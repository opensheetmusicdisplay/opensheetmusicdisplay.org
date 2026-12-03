// Builds the four inventories from what the sources say. Nothing here talks to the network: it
// reads the scratch folders the collectors filled (fetch-wp.mjs, collect-external.mjs) and a
// Search Console export (a CSV with the columns page, clicks, impressions). Run order, from the
// repository root, with $SCRATCH a folder outside the repository:
//
//   node migration/inventory/fetch-wp.mjs $SCRATCH/wp
//   node migration/inventory/collect-external.mjs $SCRATCH/clones $SCRATCH/external-raw.json
//   (export the pages of the Search Console property, 16 months, as $SCRATCH/search-console.csv)
//   node migration/inventory/build.mjs --wp $SCRATCH/wp --external $SCRATCH/external-raw.json \
//        --search-console $SCRATCH/search-console.csv --range 2025-07-20..2026-11-20 \
//        --private-out <a private folder>
//   node migration/inventory/probe-live.mjs      (what each address answers on the live site today)
//   node migration/inventory/build-redirects.mjs (public/_redirects and the short-link list)
//
// The inventories in this folder are REDACTED: where an address was found is a category ("public
// repository <name>", "private repository", "internal note", "Search Console", "WordPress REST"),
// never a private repository, a note or a path, and Search Console numbers are a yes/no. The full
// versions, with file and line and the numbers, are written to --private-out and are not for this
// repository. The URL inventory (`urlInventory`) and the notes folders come from private.config.json.
// Every entry has `decision` (what the new site does; expectations.mjs). `liveToday` comes from
// probe-live.mjs and is kept when a file is rebuilt.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decisionFor, PAGE_REDIRECTS, UPLOAD_ALIASES, DEMO_BUILDS, FEEDS, SITEMAPS, ARCHIVE_YEARS, STATIC_FILES, SITE } from './decisions.mjs';
import { decideUpload, decideUrl, decideExternal, decideTechnical } from './expectations.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).flatMap((a, i, all) => (a.startsWith('--') ? [[a.slice(2), all[i + 1]]] : [])));
for (const k of ['wp', 'external', 'search-console', 'private-out']) if (!args[k]) throw new Error(`--${k} is required`);
const config = JSON.parse(readFileSync(path.join(here, 'private.config.json'), 'utf8'));
if (!config.urlInventory) throw new Error('private.config.json: urlInventory is required');
const range = args.range || 'unknown';
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
mkdirSync(args['private-out'], { recursive: true });

/** Keeps the probe results of an earlier run for the same key. */
function keepLive(name, key, entries) {
  const file = path.join(here, name);
  if (!existsSync(file)) return entries;
  const old = new Map(readJson(file).entries.map((e) => [e[key], e.liveToday]));
  for (const e of entries) if (old.get(e[key])) e.liveToday = old.get(e[key]);
  return entries;
}
const pathOf = (link) => decodeURI(new URL(link).pathname);
const stripText = (html) => html.replace(/<[^>]+>/g, '').replace(/&#8217;/g, '’').replace(/&amp;/g, '&').replace(/&#8211;/g, '–').trim();
const isUpload = (p) => p.startsWith('/wp-content/uploads/');

// ---------------------------------------------------------------- WordPress REST
const pages = readJson(path.join(args.wp, 'pages.json'));
const posts = readJson(path.join(args.wp, 'posts.json'));
const media = readJson(path.join(args.wp, 'media.json'));
const categories = readJson(path.join(args.wp, 'categories.json'));
const tags = readJson(path.join(args.wp, 'tags.json'));
const users = readJson(path.join(args.wp, 'users.json'));
const contents = new Map();
for (const p of posts) contents.set(pathOf(p.link), p.content.rendered);
for (const f of readdirSync(path.join(args.wp, 'page-content'))) {
  const d = readJson(path.join(args.wp, 'page-content', f));
  contents.set(pathOf(d.link), d.content.rendered);
}

// ---------------------------------------------------------------- urls
const urls = new Map();
const addUrl = (p, patch, source) => {
  const e = urls.get(p) ?? { path: p, sources: [] };
  Object.assign(e, patch);
  if (!e.sources.includes(source)) e.sources.push(source);
  urls.set(p, e);
  return e;
};
for (const p of pages) addUrl(pathOf(p.link), { kind: 'page', wpId: p.id, title: stripText(p.title.rendered), published: p.date.slice(0, 10) }, 'wp-rest:pages');
for (const p of posts) addUrl(pathOf(p.link), { kind: 'post', wpId: p.id, title: stripText(p.title.rendered), published: p.date.slice(0, 10) }, 'wp-rest:posts');

const inventory = readFileSync(config.urlInventory, 'utf8').split(/\n## /);
const table = (title) => inventory.find((s) => s.startsWith(title)).split('\n').filter((l) => l.startsWith('|'));
const uploadsFromInventory = [];
for (const row of table('Pages and posts')) {
  const m = row.match(/`(\/[^`]*)`/);
  if (m) addUrl(m[1], {}, 'internal-note:url-inventory');
}
for (const row of table('Other URLs Search Console knows')) {
  let base = '/';
  for (const m of (row.split('|')[1] || '').matchAll(/`([^`]+)`/g)) {
    const t = m[1];
    if (t.includes('*') || t.startsWith('www.')) continue; // patterns and hosts: technical.json
    const full = t.startsWith('/') ? t : base + t;
    if (t.startsWith('/')) base = t.replace(/[^/]*$/, '');
    if (isUpload(full)) uploadsFromInventory.push(full);
    else addUrl(full, {}, 'internal-note:url-inventory');
  }
}
// Addresses the old demos page linked at the root; the live site 301s both.
for (const p of ['/public-ts-demo/', '/sponsors-ts-demo/']) addUrl(p, { kind: 'page' }, 'internal-note:demos-page-links');
// The old site's redirect plugin (2026-11-24): every source of its 26 rules, and the addresses of its 404 log
// that the new site answers (decisions.mjs). Added by hand to urls.json; kept here so a rebuild keeps them.
for (const [p, , why] of PAGE_REDIRECTS) {
  if (/redirect plugin/.test(why)) addUrl(p, {}, 'redirect-plugin:rule');
  else if (/404 on the old site/.test(why)) addUrl(p, {}, 'redirect-plugin:404-log');
}
addUrl('/about/', {}, 'redirect-plugin:rule');

const otherHosts = [];
const scUploads = [];
for (const line of readFileSync(args['search-console'], 'utf8').trim().split('\n').slice(1)) {
  const [page, clicks, impressions] = line.split(',');
  const u = new URL(page);
  const stat = { clicks: Number(clicks), impressions: Number(impressions) };
  if (u.hostname !== 'opensheetmusicdisplay.org' || u.protocol !== 'https:') {
    otherHosts.push({ url: page, ...stat, sources: [`search-console:${range}`] });
    continue;
  }
  const p = decodeURI(u.pathname);
  if (isUpload(p)) {
    scUploads.push({ path: p, search: u.search, ...stat });
    continue;
  }
  const e = addUrl(p, {}, `search-console:${range}`);
  e.searchConsole = { clicks: (e.searchConsole?.clicks ?? 0) + stat.clicks, impressions: (e.searchConsole?.impressions ?? 0) + stat.impressions };
  if (u.search) (e.variants ??= []).push(`${u.search} (${stat.impressions} impressions)`);
}
// Author archives carry people's handles. They all follow one rule (/blog/author/* -> /blog/), so only
// one of them stays as an entry; the others are counted.
const isOtherAuthor = (p) => p.startsWith('/blog/author/') && !p.startsWith('/blog/author/bukaznik/');
const otherAuthorArchives = { addresses: 0, clicks: 0, impressions: 0 };
for (const [p, e] of [...urls]) {
  if (!isOtherAuthor(p)) continue;
  urls.delete(p);
  otherAuthorArchives.addresses++;
  otherAuthorArchives.clicks += e.searchConsole?.clicks ?? 0;
  otherAuthorArchives.impressions += e.searchConsole?.impressions ?? 0;
}
const undecided = [];
const urlEntries = [...urls.values()].sort((a, b) => a.path.localeCompare(b.path));
for (const e of urlEntries) {
  e.kind ??= 'other';
  e.decision = decideUrl(e);
  if (e.decision.action === 'undecided') undecided.push(e.path);
}
const kindOf = (p) => urls.get(p)?.kind ?? 'other';

// ---------------------------------------------------------------- uploads
const uploads = new Map();
const addUpload = (p, patch, source, usedBy) => {
  const e = uploads.get(p) ?? { path: p, sources: [], usedBy: [] };
  Object.assign(e, patch);
  if (!e.sources.includes(source)) e.sources.push(source);
  if (usedBy && !e.usedBy.includes(usedBy)) e.usedBy.push(usedBy);
  uploads.set(p, e);
  return e;
};
const spacesToWp = new Map(); // address on the media bucket -> old WordPress address
const sizeOf = new Map(); // old address of a size -> its attachment id
const guidNotUpload = [];
const attachmentPages = {}; // the attachment page of an image -> the image's address on the media bucket
for (const m of media) {
  if (m.link && m.source_url) attachmentPages[pathOf(m.link)] = m.source_url;
  const orig = m.guid?.rendered ? pathOf(m.guid.rendered) : null;
  if (!orig || !isUpload(orig)) {
    guidNotUpload.push({ id: m.id, guid: m.guid?.rendered, mediaBucket: m.source_url });
    continue;
  }
  addUpload(orig, { kind: 'original', mime: m.mime_type, wpId: m.id, attachedTo: m.post || undefined }, 'wp-rest:media');
  if (m.source_url) spacesToWp.set(m.source_url, orig);
  const dir = orig.replace(/[^/]*$/, '');
  for (const s of Object.values(m.media_details?.sizes ?? {})) {
    const p = dir + s.file;
    if (s.source_url) spacesToWp.set(s.source_url, p);
    if (p !== orig) sizeOf.set(p, m.id);
  }
}
const REF = /(?:https?:)?\/\/(?:[a-z0-9.-]*opensheetmusicdisplay\.org|pswp\.fra1\.digitaloceanspaces\.com)\/[^\s"'<>)\\]*/gi;
const bucketOnly = new Set();
for (const [page, html] of contents) {
  for (let ref of html.replace(/\\\//g, '/').match(REF) ?? []) {
    ref = ref.replace(/&quot;.*$/, '').replace(/\?.*$/, '');
    const u = new URL(ref.startsWith('//') ? `https:${ref}` : ref);
    if (u.hostname.endsWith('digitaloceanspaces.com')) {
      const wp = spacesToWp.get(`https://${u.hostname}${u.pathname}`);
      if (wp) addUpload(wp, { kind: uploads.get(wp)?.kind ?? 'size' }, 'wp-content:references', page);
      else bucketOnly.add(u.pathname);
    } else if (isUpload(u.pathname)) {
      const p = decodeURI(u.pathname).replace(/\/{2,}/g, '/');
      addUpload(p, { kind: uploads.get(p)?.kind ?? (sizeOf.has(p) ? 'size' : 'other') }, 'wp-content:references', page);
    }
  }
}
for (const [p, id] of sizeOf) {
  const e = uploads.get(p);
  if (e) { e.kind = 'size'; e.wpId = id; }
}
for (const g of scUploads) {
  const e = addUpload(g.path, { kind: 'demo', searchConsole: { clicks: (uploads.get(g.path)?.searchConsole?.clicks ?? 0) + g.clicks, impressions: (uploads.get(g.path)?.searchConsole?.impressions ?? 0) + g.impressions } }, `search-console:${range}`);
  if (g.search) (e.variants ??= []).push(`${g.search} (${g.impressions} impressions)`);
}
for (const p of uploadsFromInventory) addUpload(p, { kind: 'demo' }, 'internal-note:url-inventory');
// The multisite spelling of kept files that the old site's 404 log shows people still ask for (decisions.mjs).
for (const [p] of UPLOAD_ALIASES) addUpload(p, {}, 'redirect-plugin:404-log');
for (const dir of DEMO_BUILDS) {
  addUpload(dir, { kind: 'demo' }, 'demo build kept at its address');
  addUpload(`${dir}index.html`, { kind: 'demo' }, 'demo build kept at its address');
}

// ---------------------------------------------------------------- external links
const raw = readJson(args.external);
const visibility = new Map(raw.scanned.map((r) => [r.repo, r.visibility]));
const links = new Map();
const addLink = (url, source, extra = {}) => {
  const e = links.get(url) ?? { url, sources: [] };
  Object.assign(e, extra);
  if (!e.sources.includes(source)) e.sources.push(source);
  links.set(url, e);
};
for (const h of raw.hits) {
  if (h.url.includes('node_modules')) continue; // a path inside a build folder, not an address
  const u = new URL(h.url);
  addLink(`${u.protocol}//${u.hostname.replace(/^www\./, '')}${decodeURI(u.pathname)}${u.search}`, h.source, { host: u.hostname });
}
// Links we know of from the URL inventory that no repository holds (a PDF, a store listing, a zap).
for (const [url, source] of [
  [`${SITE}/wp-content/uploads/sites/2/osmd-braille-demo/index.html`, 'internal-note:url-inventory'],
  [`${SITE}/wp-content/uploads/sites/2/osmd-braille-demo/`, 'internal-note:project-notes'],
  [`${SITE}/privacy-policy-kotlin-test-app/`, 'internal-note:url-inventory'],
  [`${SITE}/feed/`, 'internal-note:url-inventory'],
  [`${SITE}/github-sponsor-sign-up/`, 'internal-note:url-inventory'],
]) addLink(url, source, { host: 'opensheetmusicdisplay.org' });

const apexLinks = [];
const otherLinkHosts = [];
for (const e of [...links.values()].sort((a, b) => a.url.localeCompare(b.url))) {
  const u = new URL(e.url);
  e.path = decodeURI(u.pathname) + u.search;
  if (/^(www\.)?opensheetmusicdisplay\.org$/.test(u.hostname)) {
    delete e.host;
    if (isUpload(u.pathname)) addUpload(decodeURI(u.pathname), { kind: uploads.get(decodeURI(u.pathname))?.kind ?? 'other' }, 'outside link');
    e.decision = decideExternal(e.path, kindOf);
    if (e.decision.action === 'undecided') undecided.push(e.url);
    apexLinks.push(e);
  } else otherLinkHosts.push(e);
}
for (const u of uploads.values()) u.decision = decideUpload(u.path);
const uploadEntries = [...uploads.values()].sort((a, b) => a.path.localeCompare(b.path));

// ---------------------------------------------------------------- technical
const tech = [];
const addTech = (address, kind, source, extra = {}) => tech.push({ address, kind, sources: [source], ...extra });
for (const [a] of FEEDS) addTech(a, 'feed', 'live site answers it');
for (const q of ['rss2', 'rss', 'atom', 'rdf']) addTech(`/?feed=${q}`, 'feed', 'live site 301s it to /feed/');
for (const s of SITEMAPS) addTech(s, 'sitemap', 'robots.txt and the sitemap index of the live site');
for (const c of categories) addTech(pathOf(c.link), 'archive:category', 'wp-rest:categories');
for (const t of tags) addTech(pathOf(t.link), 'archive:tag', 'wp-rest:tags');
for (const u of users.filter((x) => x.slug === 'bukaznik')) addTech(pathOf(u.link), 'archive:author', `wp-rest:users (${users.length} authors; one archive is listed, the others follow the same rule)`);
for (let n = 2; n <= Math.ceil(posts.length / 10) + 1; n++) addTech(`/blog/page/${n}/`, 'archive:page-number', 'live site paginates /blog/ at 10 posts');
for (const y of ARCHIVE_YEARS) addTech(`/blog/${y}/`, 'archive:date', 'live site answers date archives');
for (const a of ['/blog/2021/07/', '/blog/2021/07/01/', '/blog/2020/12/25/']) addTech(a, 'archive:date', 'live site answers month and day archives');
for (const q of ['author=1', 'cat=1', 'tag=osmd', 'paged=2', 'm=202101']) addTech(`/?${q}`, 'archive:query', 'live site answers WordPress query-string archives');
for (const p of posts) {
  addTech(`/?p=${p.id}`, 'short-link:post', 'the live site 301s /?p=<id> to the post', { wpId: p.id });
  addTech(`${pathOf(p.link)}feed/`, 'post-extra', "a post's comment feed (200 on the live site)", { post: decideUrl({ path: pathOf(p.link), kind: 'post' }).to ?? pathOf(p.link) });
  addTech(`${pathOf(p.link)}embed/`, 'post-extra', "a post's embed page (200 on the live site)", { post: decideUrl({ path: pathOf(p.link), kind: 'post' }).to ?? pathOf(p.link) });
}
for (const p of pages) addTech(`/?page_id=${p.id}`, 'short-link:page', 'the live site 301s /?page_id=<id> to the page', { wpId: p.id });
for (const [a, to] of [['/Contact/', '/custom-development/#contact'], ['/Team/', '/about/#team'], ['/blog/Jianpu-Mode/', '/blog/jianpu-mode/'], ['/Demos/', '/demos/']]) addTech(a, 'uppercase', 'the live site answers 200 in any case', { to });
for (const [page, bucket] of Object.entries(attachmentPages)) addTech(page, 'attachment-page', 'wp-rest:media (the attachment page; the live site redirects it to the image)', { bucket });
for (const a of ['/wp-login.php', '/xmlrpc.php', '/wp-cron.php', '/wp-comments-post.php', '/wp-signup.php', '/wp-trackback.php', '/wp-admin/', '/wp-admin/admin-ajax.php', '/wp-json/', '/wp-json/wp/v2/posts', '/wp-includes/js/jquery/jquery.js', '/wp-content/plugins/', '/wp-content/themes/', '/readme.html', '/index.php'])
  addTech(a, 'wordpress-machine', 'probes of the live site (login 403, xmlrpc 403, wp-json 200, wp-admin 302 to login)');
for (const [a] of STATIC_FILES) addTech(a, 'static-file', 'the live site answers it (funding.json, robots.txt) or the new build does');
const urlList = [...urls.values()];
for (const e of tech) {
  e.decision = decideTechnical(e, urlList);
  if (e.decision.action === 'undecided') undecided.push(e.address);
}
// `bucket` is the lookup key for attachment pages: kept in attachment-pages.json, not per entry.
for (const e of tech) delete e.bucket;

// ---------------------------------------------------------------- redaction
const category = (source) => {
  if (source.startsWith('repo:')) {
    const name = source.split(':')[1];
    return visibility.get(name) === 'PUBLIC' ? `public repository ${name}` : 'private repository';
  }
  if (source.startsWith('wiki:')) return 'public repository opensheetmusicdisplay/opensheetmusicdisplay (wiki)';
  if (source.startsWith('npm:')) return 'npm page';
  if (source.startsWith('wordpress.org:')) return 'WordPress.org plugin page';
  if (source.startsWith('github:')) return visibility.get(source.split(':')[1]) === 'PUBLIC' ? `public repository ${source.split(':')[1]} (homepage field)` : 'private repository';
  if (source.startsWith('note:') || source.startsWith('internal-note:')) return 'internal note';
  if (source.startsWith('redirect-plugin:404-log')) return "the old site's 404 log";
  if (source.startsWith('redirect-plugin:')) return "the old site's redirect plugin";
  if (source.startsWith('search-console:')) return 'Search Console';
  if (source.startsWith('wp-rest:')) return 'WordPress REST';
  if (source.startsWith('wp-content:')) return 'content of posts and pages (WordPress REST)';
  return source;
};
const redactSources = (sources) => [...new Set(sources.map(category))];
const noNumbers = (v) => v.replace(/ \(\d+ impressions\)/, '');
function toPublic(e) {
  const { searchConsole, variants, sources, ...rest } = e;
  const out = { ...rest, sources: redactSources(sources) };
  if (searchConsole) out.seenInSearchConsole = true;
  if (variants) out.queryStringsSeen = variants.map(noNumbers);
  return out;
}

const header = (about, extra = {}) => ({ about, generated: today, ...extra });
const files = {
  'urls.json': (pub) => ({
    ...header('Every address of the old site we know of, apart from uploads (uploads.json) and technical WordPress addresses (technical.json): the 2026-11-01 URL inventory, the WordPress REST pages and posts, and Search Console. `decision` is what the new site does with it (decisions.mjs).', {
      sources: {
        'internal note': 'the 2026-11-01 URL inventory',
        'WordPress REST': `/wp-json/wp/v2/pages: ${pages.length} published pages (the content of /show/ answers 500); /wp-json/wp/v2/posts: ${posts.length} published posts (drafts need a login)`,
        'Search Console': 'the property of the domain, dimension "page", 16 months; `seenInSearchConsole` is yes/no here',
      },
    }),
    count: urlEntries.length,
    otherHosts: pub ? otherHosts.map(({ url, sources }) => ({ url, sources: redactSources(sources) })) : otherHosts,
    otherAuthorArchives: pub ? { addresses: otherAuthorArchives.addresses, rule: '/blog/author/* -> /blog/; handles left out on purpose' } : otherAuthorArchives,
    entries: keepLive('urls.json', 'path', (pub ? urlEntries.map(toPublic) : urlEntries)),
  }),
  'uploads.json': (pub) => ({
    ...header('Every path under wp-content/uploads still in use: the WordPress media library (originals), what kept posts and pages reference (including sizes), Search Console, outside links and the three hosted demo builds. `decision.action` "media" means a 301 from the export worker\'s media-manifest.json; "file" means the path is served as a file at exactly this address.', {
      sources: {
        'WordPress REST': `/wp-json/wp/v2/media: ${media.length} attachments; each original is its guid path under /wp-content/uploads/sites/2/`,
        'content of posts and pages (WordPress REST)': `src and href in the content of ${contents.size} posts and pages (via the media bucket, mapped back through the media list, or directly)`,
        'Search Console': 'pages with impressions',
        'outside link': 'an outside link to a path under uploads (external-links.json)',
        'internal note': 'the three demo builds, in the URL inventory',
      },
    }),
    count: uploadEntries.length,
    bucketOnlyReferences: [...bucketOnly].sort(),
    attachmentsWithoutUploadPath: guidNotUpload,
    entries: keepLive('uploads.json', 'path', (pub ? uploadEntries.map(toPublic) : uploadEntries)),
  }),
  'external-links.json': (pub) => ({
    ...header(`Every link to opensheetmusicdisplay.org from outside this site that we control or know of: repositories of the opensheetmusicdisplay organization (private ones included), the library's wiki, npm, the WordPress.org plugin page and internal notes. ${pub ? '`sources` says what kind of place it was ("private repository", "internal note"), never which.' : 'Full provenance: file and line.'} Links to uploads also appear in uploads.json.`),
    scanned: pub
      ? { publicRepositories: raw.scanned.filter((r) => r.visibility === 'PUBLIC').map((r) => r.repo), privateRepositories: raw.scanned.filter((r) => r.visibility !== 'PUBLIC').length, internalNoteFolders: 'scanned' }
      : raw.scanned,
    issueTemplates: 'none: no .github/ISSUE_TEMPLATE in any scanned repository',
    count: apexLinks.length,
    otherHosts: otherLinkHosts.map(({ url, sources }) => ({ url, sources: pub ? redactSources(sources) : sources })),
    entries: keepLive('external-links.json', 'path', pub ? apexLinks.map(toPublic) : apexLinks),
  }),
  'technical.json': (pub) => ({
    ...header('The addresses a WordPress site answers that people or machines still call: feeds, sitemaps, archives, short links by id, post feeds, attachment pages, upper-case spellings, the login, REST and XML-RPC endpoints, robots.txt and the funding manifest. `decision` is what the new site does.', {
      sources: { 'WordPress REST': 'category, tag, user, post, page and media lists', probes: 'GET requests to the live site, probe-live.mjs' },
    }),
    count: tech.length,
    entries: keepLive('technical.json', 'address', pub ? tech.map(toPublic) : tech),
  }),
};
for (const [name, make] of Object.entries(files)) {
  writeFileSync(path.join(here, name), JSON.stringify(make(true), null, 1) + '\n');
  writeFileSync(path.join(args['private-out'], name), JSON.stringify(make(false), null, 1) + '\n');
}
writeFileSync(path.join(args['private-out'], 'external-raw.json'), JSON.stringify(raw, null, 1) + '\n');
writeFileSync(path.join(here, 'attachment-pages.json'), JSON.stringify({ about: 'The attachment page of each image on the old site -> the image on the old media bucket (the key into the export manifest). Used by build-redirects.mjs for the Worker route.', pages: attachmentPages }, null, 1) + '\n');

if (undecided.length) {
  console.error(`Undecided addresses (add them to decisions.mjs):\n  ${undecided.join('\n  ')}`);
  process.exitCode = 1;
}
console.log(`urls ${urlEntries.length} (other hosts ${otherHosts.length}), uploads ${uploadEntries.length}, external ${apexLinks.length} (+${otherLinkHosts.length} other hosts), technical ${tech.length}`);
