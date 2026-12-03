// Writes public/_redirects and worker/routes/legacy-ids.json from the decisions (decisions.mjs),
// the inventories (urls.json) and, when it exists, the WordPress export's media manifest:
//
//   node migration/inventory/build-redirects.mjs          write both files
//   node migration/inventory/build-redirects.mjs --check  fail when a file is not what this would write
//
// Cloudflare's limits for redirects of static assets, which this fails on: 2,000 static rules
// (no `*`, no `:name`) and 100 dynamic ones (a splat or a placeholder), 1,000 characters a line;
// a rule is "source destination [status]" separated by spaces, so an address with a space can't
// be written. A query string is never matched (it is passed on to the destination); that is
// why short links by id (?p=12) are the Worker's, in worker/routes/legacy.ts. Static rules go
// first, because a rule with a splat or placeholder earlier in the file makes every later static
// rule slower (wrangler says so). https://developers.cloudflare.com/workers/static-assets/redirects/
//
// The media manifest: migration/wp-export/media-manifest.json, written by the WordPress export
// (scripts/wp-export/): { map: { "<old address>": "<new path>" } }. Only keys on
// opensheetmusicdisplay.org under /wp-content/uploads/ are used, http, https and www written once
// by path. When the file is not there, the generator writes no media rule and says so in the
// file's header; check:urls then lists every upload as "waits for media-manifest.json".
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { attachmentTargets } from './kept-media.mjs';
import { PAGE_REDIRECTS, KEEP, FEEDS, SITEMAPS, SITEMAP_TARGET, ARCHIVE_PREFIXES, LOGO_REDIRECTS, UPLOAD_ALIASES, DROPPED_POSTS, DEMO_BUILDS, droppedMedia, WATCH_REDIRECTS, WATCH_DYNAMIC } from './decisions.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const check = process.argv.includes('--check');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const urls = readJson(path.join(here, 'urls.json')).entries;
const MANIFEST = path.join(root, 'migration/wp-export/media-manifest.json');
const EXPORT_REPORT = path.join(root, 'migration/wp-export/report.json');

const rules = []; // { from, to, section }
const sources = new Map();
function rule(from, to, section) {
  if (/\s/.test(from) || /\s/.test(to)) throw new Error(`whitespace in a rule: "${from}" "${to}"`);
  if (from === to) throw new Error(`rule to itself: ${from}`);
  const old = sources.get(from);
  if (old) {
    if (old.to === to) return;
    throw new Error(`${from} has two targets: ${old.to} (${old.section}) and ${to} (${section})`);
  }
  const r = { from, to, section };
  sources.set(from, r);
  rules.push(r);
}
const slashless = (p) => (p.endsWith('/') && p !== '/' ? p.slice(0, -1) : null);
/** A source in both forms: with its trailing slash and without. */
function both(from, to, section) {
  rule(from, to, section);
  const bare = slashless(from);
  if (bare) rule(bare, to, section);
}

// A. one 301 for each page that moved, in both slash forms.
for (const [from, to] of PAGE_REDIRECTS) both(from, to, 'pages that moved (decisions.mjs, PAGE_REDIRECTS)');

// B. a kept address without its trailing slash: one 301, not the asset layer's 307.
const posts = urls.filter((e) => e.kind === 'post' && e.decision.action === 'keep');
for (const p of Object.keys(KEEP)) if (slashless(p)) rule(slashless(p), p, 'kept addresses without their trailing slash');
for (const e of posts) rule(slashless(e.path), e.path, 'kept addresses without their trailing slash');

// C-F. technical addresses of a WordPress site.
for (const [from] of FEEDS) both(from, '/feed/', 'feeds');
rule('/feed', '/feed/', 'feeds');
for (const from of SITEMAPS) rule(from, SITEMAP_TARGET, 'sitemaps');
// Date archives (/blog/2021/, /blog/2021/07/, /blog/2021/07/01/) are the Worker's: one pattern, no rule.

// G. the old date permalinks (/2021/02/15/<slug>/), 404 on the live site today but linked from old
// posts and from other sites: every post's old address goes to where the post lives now.
for (const e of urls.filter((u) => u.kind === 'post')) {
  const slug = e.path.replace(/^\/blog\/|\/$/g, '');
  const [y, m, d] = e.published.split('-');
  // Both slash forms: the asset layer does not match the slash-less spelling to a rule written with its slash (404 watch, day 0).
  both(`/${y}/${m}/${d}/${slug}/`, DROPPED_POSTS.includes(e.path) ? '/blog/' : e.path, 'old date permalinks of the posts');
}

// G1. addresses the 404 watch of the launch day found (decisions.mjs, WATCH_REDIRECTS).
for (const [from, to] of WATCH_REDIRECTS) both(from, to, 'found by the 404 watch of the launch day');

// H. logos that outside READMEs load from the old upload folders.
for (const [from, to] of LOGO_REDIRECTS) rule(from, to, 'logos');
// H1. the multisite spelling of kept uploads (decisions.mjs, UPLOAD_ALIASES).
for (const [from, to] of UPLOAD_ALIASES) rule(from, to, 'uploads: the multisite spelling of kept files');

// H2. each hosted demo build's index.html: the build itself is a file (no rule), but the asset
// layer answers index.html with a 307 to the folder; a rule here comes first and makes it one 301.
for (const dir of DEMO_BUILDS) rule(`${dir}index.html`, dir, 'demo builds: index.html to its folder');

// I. media: every old upload address the WordPress export moved.
let media = null;
if (existsSync(MANIFEST)) {
  const map = readJson(MANIFEST).map;
  media = new Map();
  for (const [oldAddress, target] of Object.entries(map)) {
    const u = new URL(oldAddress);
    if (!/^(www\.)?opensheetmusicdisplay\.org$/.test(u.hostname)) continue;
    const p = decodeURIComponent(u.pathname).replace(/\/{2,}/g, '/');
    if (!p.startsWith('/wp-content/uploads/')) continue;
    if (droppedMedia(p)) continue; // dropped on purpose (decisions.mjs, DROPPED_MEDIA): no redirect to a file that is gone
    if (media.has(p) && media.get(p) !== target) throw new Error(`manifest: ${p} has two targets`);
    media.set(p, target);
  }
  for (const [from, to] of [...media].sort(([a], [b]) => a.localeCompare(b))) {
    if (sources.has(from)) continue; // a decision made here wins (logos)
    rule(from, to, 'media (migration/wp-export/media-manifest.json)');
  }
}

// J. dynamic rules last: the archives of the old blog.
for (const prefix of ARCHIVE_PREFIXES) rule(`${prefix}*`, '/blog/', 'archives of the old blog (dynamic)');
for (const [from, to] of WATCH_DYNAMIC) rule(from, to, 'found by the 404 watch of the launch day (dynamic)');

// The file.
const dynamic = (r) => /[*:]/.test(r.from);
const staticCount = rules.filter((r) => !dynamic(r)).length;
const dynamicCount = rules.length - staticCount;
const lines = [
  '# GENERATED by migration/inventory/build-redirects.mjs from migration/inventory/decisions.mjs, the',
  '# inventories and, when it exists, migration/wp-export/media-manifest.json. Do not edit by hand:',
  '# change decisions.mjs and run `npm run redirects:build`. `npm test` fails when this file is stale.',
  '#',
  `# ${rules.length} rules: ${staticCount} static (limit 2,000), ${dynamicCount} dynamic (limit 100).`,
  media
    ? `# Media: ${[...media].length} old upload addresses from the export manifest (http, https and www written once).`
    : '# Media: migration/wp-export/media-manifest.json was not there when this was generated, so there is no media rule yet.',
  '# Not here, on purpose: the three hosted demo builds under /wp-content/uploads/sites/2/ (served as files, no rule),',
  '# short links by id (?p=12) and the 410 for /wp-login.php, /xmlrpc.php and the like (worker/routes/legacy.ts), www and http (Cloudflare).',
];
let section = '';
const width = 66;
for (const r of rules) {
  if (r.section !== section) {
    section = r.section;
    lines.push('', `# ${section}`);
  }
  lines.push(`${r.from}${' '.repeat(Math.max(2, width - r.from.length))}${r.to}  301`);
}
const text = lines.join('\n') + '\n';

const problems = [];
if (staticCount > 2000) problems.push(`${staticCount} static rules; Cloudflare allows 2,000`);
if (dynamicCount > 100) problems.push(`${dynamicCount} dynamic rules; Cloudflare allows 100`);
if (rules.length > 2100) problems.push(`${rules.length} rules; Cloudflare allows 2,100 in all`);
for (const l of lines) if (l.length > 1000) problems.push(`a line of ${l.length} characters: ${l.slice(0, 60)}`);
// No chains: a destination that is itself the source of a rule.
for (const r of rules) {
  const next = sources.get(r.to.split('#')[0]);
  if (next && !dynamic(next)) problems.push(`chain: ${r.from} -> ${r.to} -> ${next.to}`);
}

// Short links by id, for worker/routes/legacy.ts: where /?p=<id> and /?page_id=<id> go.
const ids = { posts: {}, pages: {} };
const targetOf = (e) => {
  if (e.decision.action === 'keep') return e.path;
  if (e.decision.action === 'redirect') return e.decision.to;
  return null;
};
for (const e of urls) {
  const target = targetOf(e);
  if (!e.wpId || !target) continue;
  (e.kind === 'post' ? ids.posts : ids.pages)[e.wpId] = target;
}
if (existsSync(EXPORT_REPORT)) {
  // The export's list (its `posts` also holds the pages it kept, keyed "page:<slug>") can hold items the
  // public API did not: any id we don't have yet goes to the path of its link.
  for (const post of Object.values(readJson(EXPORT_REPORT).posts ?? {})) {
    if (post.id && post.link && !ids.posts[post.id] && !ids.pages[post.id]) ids.posts[post.id] = new URL(post.link).pathname;
  }
}
// Attachment pages of images (/blog/<post>/<image>/): the old site redirects them to the image. Mapped to
// the file the site has for it (kept-media.mjs: the export manifest, then the files in public/media/); one entry each in the Worker's list, not a rule.
const attachmentPages = Object.fromEntries(attachmentTargets() ?? []);
const droppedPosts = urls.filter((e) => e.kind === 'post' && e.decision.action === 'redirect').map((e) => e.path);
const idsText = JSON.stringify({ about: 'Generated by migration/inventory/build-redirects.mjs: where /?p=<id> and /?page_id=<id> of the old WordPress site go, the posts that were dropped, and where the attachment page of each image goes.', ...ids, droppedPosts, attachmentPages }, null, 1) + '\n';

const files = [
  [path.join(root, 'public/_redirects'), text],
  [path.join(root, 'worker/routes/legacy-ids.json'), idsText],
];
if (check) {
  for (const [file, content] of files) if (!existsSync(file) || readFileSync(file, 'utf8') !== content) problems.push(`${path.relative(root, file)} is stale: run npm run redirects:build`);
} else {
  for (const [file, content] of files) writeFileSync(file, content);
}
console.log(`${rules.length} rules (${staticCount} static, ${dynamicCount} dynamic), ${Object.keys(ids.posts).length} post ids, ${Object.keys(ids.pages).length} page ids, media ${media ? media.size : 'no manifest'}, attachment pages ${Object.keys(attachmentPages).length}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
