#!/usr/bin/env node
// Exports opensheetmusicdisplay.org's WordPress content into this repository.
//
//   cd scripts/wp-export && npm ci && node export.mjs [options]
//
// What it does (read-only against WordPress: public REST API, GET only, a plain client name as
// user agent, a pause between requests):
//   1. Reads the published posts, pages, users, categories, tags and media list.
//   2. Writes the raw answers for published posts and pages to migration/wp-export/raw/.
//   3. Converts every kept post to src/content/blog/<slug>.md, and the two pages we keep to
//      src/content/pages/en/<slug>.md (convert.mjs).
//   4. Downloads the files the kept posts and pages use into public/media/ (served as /media/...)
//      and writes migration/wp-export/media-manifest.json (old address -> new address).
//   5. Writes migration/wp-export/report.json and media-report.json.
//
// Options
//   --offline   convert from the raw files already in migration/wp-export/raw/ (no WordPress calls;
//               downloads still happen unless --no-media)
//   --no-media  do not download media
//   --drafts    ALSO export drafts, pending, scheduled and private posts. They need a WordPress login:
//               set WP_USER and WP_APP_PASSWORD (a WordPress application password) in your own shell.
//               The script only reads those two variables, sends them to opensheetmusicdisplay.org
//               over HTTPS as Basic authentication, and never prints or writes them. Drafts go to
//               migration/wp-export/drafts/ (git-ignored: they are unpublished, and this repository
//               becomes public), with their images beside them. To publish one, move its .md to
//               src/content/blog/ and its media folder content to public/media/.
//
// Running it again
//   The output is a function of what WordPress answers. A second run rewrites the same files and
//   never duplicates (the file name is the post's slug) or deletes one. Hand edits are kept for a
//   file whose front matter says `handEdited: true`: the script skips it and lists it in
//   report.json. Without that line a file is rewritten. Downloads already on disk are not fetched
//   again. Posts the script no longer sees (unpublished or deleted in WordPress) stay in the
//   repository until someone removes them.
import { readFile, writeFile, mkdir, stat, readdir, rm, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlToMarkdown, plainText, paragraphs } from './convert.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// WP_SITE exists for testing the drafts path against a local mock; leave it unset for the real run.
const SITE = process.env.WP_SITE ?? 'https://opensheetmusicdisplay.org';
const API = `${SITE}/wp-json/wp/v2`;
const UA = 'osmd-relaunch-export/1.0 (read-only migration script)';
const PAUSE_MS = 700;
const MEDIA_PAUSE_MS = 250;

/** Dropped on purpose: the two NFT posts (their addresses go to /blog/, migration/inventory/decisions.mjs). */
const DROP = new Set(['10-ideas-for-nfts-in-classical-music', 'nfts-are-boring-nfts-are-revolutionary']);
/** Pages kept as they are, in the site's frame. */
const KEEP_PAGES = new Set(['music-xml-audio-player', 'privacy-policy-kotlin-test-app']);

const args = new Set(process.argv.slice(2));
const OFFLINE = args.has('--offline');
const NO_MEDIA = args.has('--no-media');
const DRAFTS = args.has('--drafts');

const dir = (...p) => path.join(ROOT, ...p);
const MIG = dir('migration/wp-export');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exists = async (p) => stat(p).then((s) => s.size > 0, () => false);
const writeJson = async (p, data) => {
  await mkdir(path.dirname(p), { recursive: true });
  await writeFile(p, JSON.stringify(data, null, 2) + '\n');
};

// ---- WordPress REST ---------------------------------------------------------------------------
let auth = '';
if (DRAFTS) {
  const u = process.env.WP_USER;
  const pw = process.env.WP_APP_PASSWORD;
  if (!u || !pw) {
    console.error('--drafts needs WP_USER and WP_APP_PASSWORD in the environment (a WordPress application password).');
    process.exit(2);
  }
  auth = 'Basic ' + Buffer.from(`${u}:${pw}`).toString('base64');
}

let last = 0;
async function http(url, { headers = {}, method = 'GET', retries = 3, pause = PAUSE_MS } = {}) {
  for (let attempt = 0; ; attempt++) {
    const wait = last + pause - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    try {
      const res = await fetch(url, { method, headers: { 'User-Agent': UA, ...headers }, redirect: 'follow' });
      if ((res.status >= 500 || res.status === 429) && attempt < retries) {
        await sleep(2000 * (attempt + 1));
        continue;
      }
      return res;
    } catch (e) {
      if (attempt >= retries) throw e;
      await sleep(2000 * (attempt + 1));
    }
  }
}

async function wpJson(route, params = {}, { authed = false } = {}) {
  const url = new URL(`${API}/${route}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await http(url.href, { headers: authed ? { Authorization: auth } : {} });
  if (!res.ok) {
    const err = new Error(`GET /${route} answered ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return { data: await res.json(), total: Number(res.headers.get('x-wp-total') ?? 0), pages: Number(res.headers.get('x-wp-totalpages') ?? 1) };
}

const reportedTotals = {};
async function wpAll(route, params = {}, opts) {
  const out = [];
  for (let page = 1; ; page++) {
    const { data, pages, total } = await wpJson(route, { per_page: 100, ...params, page }, opts);
    reportedTotals[route] = total;
    out.push(...data);
    if (page >= pages) return out;
  }
}

// ---- raw archive --------------------------------------------------------------------------------
async function loadRaw(kind) {
  const base = path.join(MIG, 'raw', kind);
  const items = [];
  for (const f of (await readdir(base).catch(() => [])).filter((n) => n.endsWith('.json')).sort()) {
    items.push(JSON.parse(await readFile(path.join(base, f), 'utf8')));
  }
  return items;
}

const report = {
  generated: new Date().toISOString(),
  source: SITE,
  counts: {},
  dropped: [],
  handEditedSkipped: [],
  pageFetchFailures: [],
  posts: {},
  codeBlocks: [],
  downloads: { failed: [] },
};

let posts, pages, users, categories, tags, mediaList;
if (OFFLINE) {
  posts = await loadRaw('posts');
  pages = await loadRaw('pages');
  const idx = JSON.parse(await readFile(path.join(MIG, 'raw/pages-index.json'), 'utf8'));
  report.pageFetchFailures = idx.failures;
  report.reportedTotals = idx.reportedTotals;
  const tax = JSON.parse(await readFile(path.join(MIG, 'raw/taxonomies.json'), 'utf8'));
  ({ users, categories, tags } = tax);
  mediaList = JSON.parse(await readFile(path.join(MIG, 'media-items.json'), 'utf8'));
} else {
  console.log('posts…');
  posts = await wpAll('posts', { status: 'publish' });
  console.log(`  ${posts.length} published posts`);
  console.log('pages…');
  const index = await wpAll('pages', { status: 'publish', _fields: 'id,slug,link,status' });
  const pagesTotal = reportedTotals.pages;
  pages = [];
  for (const entry of index) {
    try {
      pages.push((await wpJson(`pages/${entry.id}`)).data);
    } catch (e) {
      // Some page makes WordPress answer 500 (a plugin block that crashes while rendering).
      report.pageFetchFailures.push({ id: entry.id, slug: entry.slug, link: entry.link, error: e.message });
    }
  }
  console.log(`  ${index.length} published pages, ${pages.length} fetched, ${report.pageFetchFailures.length} failed`);
  users = (await wpAll('users')).map((u) => ({ id: u.id, name: u.name, slug: u.slug })); // no avatar hashes in a public repo
  categories = (await wpAll('categories', { _fields: 'id,name,slug,count' }));
  tags = (await wpAll('tags', { _fields: 'id,name,slug,count' }));
  console.log('media…');
  mediaList = (await wpAll('media')).map((m) => ({
    id: m.id,
    date_gmt: m.date_gmt,
    slug: m.slug,
    mime_type: m.mime_type,
    alt_text: m.alt_text,
    post: m.post,
    source_url: m.source_url,
    file: m.media_details?.file,
    width: m.media_details?.width,
    height: m.media_details?.height,
    filesize: m.media_details?.filesize ?? m.filesize,
    sizes: Object.fromEntries(
      Object.entries(m.media_details?.sizes ?? {}).map(([k, s]) => [k, { source_url: s.source_url, width: s.width, height: s.height, filesize: s.filesize }])
    ),
  }));
  console.log(`  ${mediaList.length} media items listed (the API's X-WP-Total says ${reportedTotals.media})`);
  report.reportedTotals = { posts: reportedTotals.posts, pages: pagesTotal, media: reportedTotals.media };
  await writeJson(path.join(MIG, 'raw/pages-index.json'), { reportedTotals: report.reportedTotals, failures: report.pageFetchFailures, pages: index });
  // Raw archive: what the REST API returned, one file per published post and page.
  for (const p of posts) await writeJson(path.join(MIG, 'raw/posts', `${p.id}.json`), p);
  for (const p of pages) await writeJson(path.join(MIG, 'raw/pages', `${p.id}.json`), p);
  await writeJson(path.join(MIG, 'raw/taxonomies.json'), { users, categories, tags });
  await writeJson(path.join(MIG, 'media-items.json'), mediaList);
}
const authorName = new Map(users.map((u) => [u.id, u.name]));
const catName = new Map(categories.map((c) => [c.id, c.name]));
const tagName = new Map(tags.map((t) => [t.id, t.name]));
const mediaById = new Map(mediaList.map((m) => [m.id, m]));
// Some old posts point at wp-content/uploads addresses that answer 404 today; the file is in the media
// library (on DigitalOcean Spaces) under a different folder. Look it up by file name.
const byBasename = new Map();
for (const m of mediaList) {
  for (const u of [m.source_url, ...Object.values(m.sizes).map((x) => x.source_url)]) {
    if (!u) continue;
    const b = decodeURIComponent(new URL(u).pathname.split('/').pop());
    byBasename.set(b, [...(byBasename.get(b) ?? []), u]);
  }
}

// ---- media addresses ------------------------------------------------------------------------------
const OWN_HOSTS = new Set(['opensheetmusicdisplay.org', 'www.opensheetmusicdisplay.org', 'osmd.osmd.cloud']);
const safe = (s) => s.replace(/[^\w.\-/]+/g, '-').replace(/-{2,}/g, '-');

function localPath(url) {
  const u = new URL(url);
  const p = decodeURIComponent(u.pathname);
  let m;
  if (u.hostname === 'pswp.fra1.digitaloceanspaces.com' && (m = p.match(/^\/u\/sites\/\d+\/(.+)$/))) return '/media/' + safe(m[1]);
  if ((m = p.match(/\/wp-content\/uploads\/(?:sites\/\d+\/)?(.+)$/))) return '/media/' + safe(m[1]);
  if (u.hostname === 'user-images.githubusercontent.com') return '/media/github' + safe(p);
  if (u.hostname === 'i.ytimg.com') return '/media/video-posters/' + safe(p.split('/')[2]) + '.jpg';
  return `/media/ext/${safe(u.hostname)}${safe(p)}`;
}
const isUpload = (u) =>
  u.hostname === 'pswp.fra1.digitaloceanspaces.com' ||
  u.hostname === 'user-images.githubusercontent.com' ||
  (OWN_HOSTS.has(u.hostname) && /\/wp-content\/uploads\//.test(u.pathname));

/** old address -> { to, kind, posts:Set } ; the ones we download. */
const wanted = new Map();
let currentOwner = '';
function useMedia(url, kind = 'image', alternatives = []) {
  const to = localPath(url);
  const key = url.replace(/^http:\/\//, 'https://');
  if (!wanted.has(key)) wanted.set(key, { from: url, to, kind, alternatives, owners: new Set() });
  wanted.get(key).owners.add(currentOwner);
  return to;
}

const ctxBase = {
  strings: { watchOn: 'Watch on YouTube' },
  media: (url, kind) => {
    const u = new URL(url);
    if (isUpload(u)) return useMedia(url.split('#')[0], kind ?? 'image');
    if (kind === 'image' || kind === 'video') return useMedia(url, kind); // a picture on another host: keep our own copy
    return url;
  },
  link: (url) => {
    const u = new URL(url);
    if (isUpload(u)) return useMedia(url.split('#')[0], 'file') + u.hash;
    if (OWN_HOSTS.has(u.hostname)) {
      const dated = u.pathname.match(/^\/\d{4}\/\d\d\/\d\d\/([^/]+)\/?$/);
      const p = dated ? `/blog/${dated[1]}/` : u.pathname;
      return p + u.search + u.hash;
    }
    return url;
  },
  videoPoster: (id) =>
    useMedia(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, 'image', [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`]),
};

// ---- front matter ------------------------------------------------------------------------------------
const q = (s) => JSON.stringify(String(s));
function frontMatter(obj) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null || v === '') continue;
    if (Array.isArray(v)) lines.push(v.length ? `${k}:\n${v.map((x) => `  - ${q(x)}`).join('\n')}` : `${k}: []`);
    else if (typeof v === 'number' || typeof v === 'boolean') lines.push(`${k}: ${v}`);
    else if (v instanceof Date) lines.push(`${k}: ${v.toISOString().replace('.000Z', 'Z')}`);
    else lines.push(`${k}: ${q(v)}`);
  }
  lines.push('---');
  return lines.join('\n');
}
const decode = (s) => plainText(String(s ?? ''));
const iso = (gmt) => new Date(gmt + 'Z');

/** A meta description is read up to about 200 characters: cut at a sentence, else at a word. */
function cap(text) {
  if (text.length <= 200) return text;
  const cut = text.slice(0, 200);
  const sentence = cut.match(/^(.{60,}[.!?])\s/);
  return sentence ? sentence[1] : cut.replace(/\s+\S*$/, '').replace(/[,;:\s-]+$/, '');
}

/** WordPress's own excerpt, or when that is only an automatic cut ending in [...], the start of the first real paragraph. */
function descriptionFrom(post) {
  const raw = decode(post.excerpt?.rendered);
  const ex = raw.replace(/\s*\[…\]\s*$/, '').replace(/\s*Continue reading.*$/i, '').trim();
  if (ex && !/\[…\]\s*$/.test(raw)) return { text: cap(ex), source: 'excerpt' };
  const first = paragraphs(post.content.rendered).find((p) => p.length > 40) ?? ex;
  if (first.length <= 170) return { text: cap(first), source: 'body' };
  const cut = first.slice(0, 170);
  const sentence = cut.match(/^(.{60,}[.!?])\s/);
  return { text: sentence ? sentence[1] : cut.replace(/\s+\S*$/, '').replace(/[,;:\s-]+$/, ''), source: 'body' };
}

function codeLanguagesFromRaw(raw) {
  if (!raw) return undefined;
  const out = [];
  for (const m of raw.matchAll(/<!-- wp:(kevinbatdorf\/code-block-pro|code|preformatted)(?: (\{[\s\S]*?\}))? \/?-->/g)) {
    let lang = '';
    try {
      lang = JSON.parse(m[2] ?? '{}').language ?? '';
    } catch {
      /* ignore */
    }
    out.push(lang);
  }
  return out;
}

// ---- convert posts -------------------------------------------------------------------------------------
async function writeOwn(file, content, key) {
  const old = await readFile(file, 'utf8').catch(() => '');
  if (/^handEdited:\s*true\s*$/m.test(old.split(/^---\s*$/m)[1] ?? '')) {
    report.handEditedSkipped.push(key);
    return false;
  }
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
  return true;
}

function convertPost(post, { outDir, keepH1 = false }) {
  const slug = new URL(post.link).pathname.replace(/^\/blog\/|\/$/g, '');
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`post ${post.id}: unexpected address ${post.link}`);
  currentOwner = `post:${slug}`;
  const issues = [];
  const codes = [];
  const rawLangs = codeLanguagesFromRaw(post.content?.raw);
  const md = htmlToMarkdown(post.content.rendered, {
    ...ctxBase,
    keepH1,
    note: (i) => issues.push(i),
    language: rawLangs ? (i) => rawLangs[i] : undefined,
    code: (c) => codes.push(c),
  });
  const media = post.featured_media ? mediaById.get(post.featured_media) : undefined;
  const image = media ? useMedia(media.source_url, 'image') : undefined;
  const desc = descriptionFrom(post);
  const front = frontMatter({
    title: decode(post.title.rendered),
    date: iso(post.date_gmt),
    modified: iso(post.modified_gmt),
    author: authorName.get(post.author) ?? String(post.author),
    categories: (post.categories ?? []).map((c) => catName.get(c) ?? String(c)),
    tags: (post.tags ?? []).map((t) => tagName.get(t) ?? String(t)),
    description: desc.text,
    image,
    imageAlt: media?.alt_text || undefined,
    wpId: post.id,
    guid: post.guid.rendered,
    draft: post.status !== 'publish' ? true : undefined,
  });
  for (const c of codes) report.codeBlocks.push({ post: slug, ...c });
  report.posts[slug] = {
    id: post.id,
    status: post.status,
    guid: post.guid.rendered,
    link: post.link,
    descriptionFrom: desc.source,
    issues,
    wordsSource: plainText(post.content.rendered).split(/\s+/).filter(Boolean).length,
    wordsMarkdown: md.replace(/<[^>]+>/g, ' ').replace(/[#*_`>[\]()!-]+/g, ' ').split(/\s+/).filter(Boolean).length,
  };
  return { slug, file: path.join(outDir, `${slug}.md`), text: `${front}\n\n${md}` };
}

const kept = [];
for (const p of posts) {
  const slug = new URL(p.link).pathname.replace(/^\/blog\/|\/$/g, '');
  if (DROP.has(slug)) {
    report.dropped.push({ id: p.id, slug, title: decode(p.title.rendered), reason: 'decision: the two NFT posts are dropped' });
    continue;
  }
  kept.push(p);
}
// Files are written after the downloads, so a file that could not be fetched can be taken out of the text.
const queue = [];
for (const p of kept) {
  const { slug, file, text } = convertPost(p, { outDir: dir('src/content/blog') });
  queue.push({ file, text, key: `src/content/blog/${slug}.md` });
}
console.log(`posts: ${posts.length} found, ${kept.length} kept, ${report.dropped.length} dropped`);

// ---- pages we keep -------------------------------------------------------------------------------------
for (const page of pages.filter((p) => KEEP_PAGES.has(p.slug))) {
  currentOwner = `page:${page.slug}`;
  const issues = [];
  // The Kotlin page holds only an iubenda embed (a link to the policy and iubenda's script). We don't
  // copy the policy's text: src/content/pages/en/privacy-policy-kotlin-test-app.md is written by hand
  // (`handEdited: true`, so this script leaves it as it is) and links to iubenda's hosted policy.
  const html = page.content.rendered;
  const md = htmlToMarkdown(html, { ...ctxBase, keepH1: true, note: (i) => issues.push(i) });
  const front = frontMatter({
    title: decode(page.title.rendered),
    description:
      page.slug === 'privacy-policy-kotlin-test-app'
        ? 'Privacy policy of OSMD Native: Kotlin Test App, published by PhonicScore GmbH.'
        : cap(decode(page.yoast_head_json?.og_description || page.excerpt?.rendered || page.title.rendered).replace(/\s*\[…\]\s*$/, '')),
    locale: 'en',
    permalink: `/${page.slug}/`,
    translationKey: page.slug,
    wpId: page.id,
    guid: page.guid.rendered,
    modified: iso(page.modified_gmt),
  });
  const file = dir('src/content/pages/en', `${page.slug}.md`);
  queue.push({ file, text: `${front}\n\n${md}`, key: `src/content/pages/en/${page.slug}.md` });
  report.posts[`page:${page.slug}`] = { id: page.id, issues };
}

// ---- drafts (needs a login; see the header) -----------------------------------------------------------
if (DRAFTS) {
  console.log('drafts…');
  const drafts = await wpAll('posts', { status: 'draft,pending,future,private', context: 'edit' }, { authed: true });
  report.drafts = [];
  const savedWanted = new Map(wanted);
  wanted.clear();
  for (const d of drafts) {
    // A draft has no public address yet: use its slug, or its id.
    d.link = `${SITE}/blog/${d.slug || `draft-${d.id}`}/`;
    d.guid ??= { rendered: `${SITE}/?p=${d.id}` };
    d.title ??= { rendered: '' };
    d.content = { rendered: d.content.rendered, raw: d.content.raw };
    d.excerpt ??= { rendered: '' };
    const { slug, file, text } = convertPost(d, { outDir: path.join(MIG, 'drafts') });
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, text);
    await writeJson(path.join(MIG, 'drafts/raw', `${d.id}.json`), d);
    report.drafts.push({ id: d.id, slug, status: d.status });
  }
  // Their images go beside them, not into public/.
  report.draftMedia = [...wanted.values()].map((w) => ({ from: w.from, to: w.to }));
  if (!NO_MEDIA) await download(wanted, path.join(MIG, 'drafts/media-root'), 'draft');
  for (const [k, v] of savedWanted) wanted.set(k, v);
  console.log(`  ${drafts.length} drafts written to migration/wp-export/drafts/`);
}

// ---- downloads ------------------------------------------------------------------------------------------
async function download(set, root, label) {
  const result = [];
  for (const w of set.values()) {
    const target = path.join(root, w.to);
    const info = { from: w.from, to: w.to, kind: w.kind, bytes: 0, ok: false };
    if (await exists(target)) {
      info.bytes = (await stat(target)).size;
      info.ok = true;
      result.push(info);
      continue;
    }
    const candidates = [w.from, ...w.alternatives];
    // The same file lives under three hosts at different times; try the others when one answers badly.
    const u = new URL(w.from);
    const m = u.pathname.match(/\/wp-content\/uploads\/(?:sites\/\d+\/)?(.+)$/);
    if (m && OWN_HOSTS.has(u.hostname)) candidates.push(`${SITE}/wp-content/uploads/${m[1]}`, `${SITE}/wp-content/uploads/sites/2/${m[1]}`);
    candidates.push(...(byBasename.get(decodeURIComponent(u.pathname.split('/').pop())) ?? []));
    let done = false;
    for (const c of candidates) {
      try {
        const res = await http(c, { pause: MEDIA_PAUSE_MS, retries: 2 });
        if (!res.ok) continue;
        const buf = Buffer.from(await res.arrayBuffer());
        if (!buf.length) continue;
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, buf);
        info.bytes = buf.length;
        info.ok = true;
        info.fetchedFrom = c;
        info.contentType = res.headers.get('content-type')?.split(';')[0];
        done = true;
        break;
      } catch {
        /* next */
      }
    }
    if (!done) report.downloads.failed.push({ from: w.from, to: w.to, owners: [...w.owners] });
    result.push(info);
  }
  console.log(`${label}: ${result.filter((r) => r.ok).length}/${result.length} files, ${(result.reduce((a, r) => a + r.bytes, 0) / 1e6).toFixed(1)} MB`);
  return result;
}

// Uploads no kept post or page uses, but that still answer 200 on the live site, so someone may link
// them (check:urls found them in the inventories): kept on purpose, the same way as a used file.
// Add an address here only after probing it; the redirect map follows from the manifest.
const KEEP_ALSO = [
  // The social card of the Braille post (osmd-braille-receives-netidee-funding); not the post's featured image.
  `${SITE}/wp-content/uploads/sites/2/2025/11/OSMD-Braille-netidee.at-Web.png`,
];
currentOwner = 'kept without a post';
for (const url of KEEP_ALSO) useMedia(url, 'image');

let downloaded = [];
if (!NO_MEDIA) {
  downloaded = await download(wanted, dir('public'), 'media');
  // A file without an extension (GitHub's user-attachments pictures) would be served without a type, and
  // our headers say nosniff: give it the extension of its content type, and the text the new address.
  const EXT = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/gif': '.gif', 'image/webp': '.webp', 'image/svg+xml': '.svg', 'video/mp4': '.mp4' };
  for (const d of downloaded) {
    if (!d.ok || /\.[a-z0-9]{2,5}$/i.test(d.to)) continue;
    const ext = EXT[d.contentType];
    if (!ext) {
      report.downloads.noExtension = [...(report.downloads.noExtension ?? []), d.to];
      continue;
    }
    const from = d.to;
    d.to = from + ext;
    await rename(dir('public', from), dir('public', d.to));
    for (const w of wanted.values()) if (w.to === from) w.to = d.to;
    for (const item of queue) item.text = item.text.split(from + '"').join(d.to + '"');
  }
  // public/media belongs to this script: a file no kept post or page uses any more goes.
  const keep = new Set([...wanted.values()].map((w) => w.to.replace(/^\/media\//, '')));
  let pruned = 0;
  for (const f of await readdir(dir('public/media'), { recursive: true }).catch(() => [])) {
    const full = path.join(dir('public/media'), f);
    if ((await stat(full)).isFile() && !keep.has(f.split(path.sep).join('/'))) {
      await rm(full);
      pruned++;
    }
  }
  if (pruned) console.log(`pruned ${pruned} files no kept post uses`);
}

// A file the origin no longer has (404, 500) is taken out of the text instead of leaving a broken
// image or video on the new site; the report lists each one.
const failedTo = new Set(report.downloads.failed.map((f) => f.to));
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const to of failedTo) {
  const pathRe = esc(to);
  for (const item of queue) {
    const before = item.text;
    item.text = item.text
      .replace(new RegExp(`<video[^>]*src="${pathRe}"[^>]*></video>\\n*`, 'g'), '')
      .replace(new RegExp(`<a href="${pathRe}">[^<]*</a>`, 'g'), '')
      .replace(new RegExp(`<a href="[^"]*">(<img src="${pathRe}"[^>]*>)</a>`, 'g'), '$1')
      .replace(new RegExp(`<img src="${pathRe}"[^>]*>`, 'g'), '')
      .replace(new RegExp(`<figure>\\s*(<figcaption>[\\s\\S]*?</figcaption>\\s*)?</figure>\\n*`, 'g'), '')
      .replace(/\n{3,}/g, '\n\n');
    if (item.text !== before) (report.downloads.removedFrom ??= []).push({ file: item.key, removed: to });
  }
}
let written = 0;
for (const { file, text, key } of queue) if (await writeOwn(file, text, key)) written++;
console.log(`files written: ${written} (${report.handEditedSkipped.length} hand-edited files skipped)`);

// ---- manifest -----------------------------------------------------------------------------------------------
// Old address -> new address, for the redirect generator (migration/inventory/build-redirects.mjs). Every address a kept post or page used, plus the
// other addresses WordPress served the same file under (sized copies, the wp-content/uploads path).
const okByTo = new Map(downloaded.filter((d) => d.ok).map((d) => [d.to, d]));
const map = {};
// Keys are https addresses; an http:// address of the same host and path is the same entry.
const add = (from, to) => {
  map[from.replace(/^http:/, 'https:')] = to;
};
for (const w of wanted.values()) if (okByTo.has(w.to) || NO_MEDIA) add(w.from, w.to);
const items = new Map(); // media id -> downloaded files
for (const m of mediaList) {
  const urls = [m.source_url, ...Object.values(m.sizes).map((s) => s.source_url)].filter(Boolean);
  const have = urls.filter((u) => okByTo.has(localPath(u)));
  if (!have.length) continue;
  // the largest downloaded copy stands in for the sizes we did not download
  const best = have.map((u) => ({ u, bytes: okByTo.get(localPath(u)).bytes })).sort((a, b) => b.bytes - a.bytes)[0];
  items.set(m.id, best);
  const wpPath = m.file;
  const all = [...urls];
  if (wpPath) {
    const dirPart = wpPath.replace(/[^/]+$/, '');
    for (const u of urls) {
      const file = decodeURIComponent(new URL(u).pathname.split('/').pop());
      all.push(`${SITE}/wp-content/uploads/${dirPart}${file}`, `${SITE}/wp-content/uploads/sites/2/${dirPart}${file}`, `http://osmd.osmd.cloud/wp-content/uploads/sites/2/${dirPart}${file}`);
    }
  }
  for (const u of all) if (!(u in map)) add(u, localPath(best.u));
}
const sortedMap = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
await writeJson(path.join(MIG, 'media-manifest.json'), {
  note: 'Old address -> new address (path on this site). Written by scripts/wp-export/export.mjs; the redirect worker reads it. Query strings are not part of the keys.',
  generated: report.generated,
  site: SITE,
  count: Object.keys(sortedMap).length,
  map: sortedMap,
});

// ---- reports -----------------------------------------------------------------------------------------------
const total = (list, f) => list.reduce((a, x) => a + (f(x) || 0), 0);
const originalBytes = total(mediaList, (m) => m.filesize);
const allSizesBytes = originalBytes + total(mediaList, (m) => total(Object.values(m.sizes), (s) => s.filesize));
const missing = mediaList.filter((m) => !m.filesize).length;
const byMime = {};
for (const m of mediaList) {
  const k = m.mime_type?.split('/')[0] ?? '?';
  byMime[k] = byMime[k] ?? { items: 0, originalBytes: 0 };
  byMime[k].items++;
  byMime[k].originalBytes += m.filesize || 0;
}
const usedBytes = total(downloaded.filter((d) => d.ok), (d) => d.bytes);
const mediaReport = {
  generated: report.generated,
  inRepository: {
    files: downloaded.filter((d) => d.ok).length,
    bytes: usedBytes,
    byKind: Object.fromEntries(
      ['image', 'video', 'file'].map((k) => [k, { files: downloaded.filter((d) => d.ok && d.kind === k).length, bytes: total(downloaded.filter((d) => d.ok && d.kind === k), (d) => d.bytes) }])
    ),
    failed: report.downloads.failed.length,
    largest: downloaded.filter((d) => d.ok).sort((a, b) => b.bytes - a.bytes).slice(0, 10).map((d) => ({ to: d.to, bytes: d.bytes })),
  },
  allMediaItemsInWordPress: {
    items: mediaList.length,
    originalBytes,
    originalsPlusEverySizeBytes: allSizesBytes,
    itemsWithoutFilesizeInApi: missing,
    byType: byMime,
  },
  files: downloaded.map((d) => ({ from: d.from, to: d.to, kind: d.kind, bytes: d.bytes, ok: d.ok })),
};
await writeJson(path.join(MIG, 'media-report.json'), mediaReport);

report.counts = {
  postsFound: posts.length,
  postsKept: kept.length,
  postsDropped: report.dropped.length,
  pagesFound: pages.length + report.pageFetchFailures.length,
  pagesFetched: pages.length,
  pagesKept: pages.filter((p) => KEEP_PAGES.has(p.slug)).length,
  mediaItems: mediaList.length,
};
report.codeBlockLanguageGuesses = report.codeBlocks.filter((c) => c.how === 'guessed').length;
await writeJson(path.join(MIG, 'report.json'), report);
console.log(JSON.stringify(report.counts));
console.log(`media in repository: ${mediaReport.inRepository.files} files, ${(usedBytes / 1e6).toFixed(1)} MB; all ${mediaList.length} WordPress items: ${(originalBytes / 1e6).toFixed(1)} MB originals, ${(allSizesBytes / 1e6).toFixed(1)} MB with every size`);
