// Where the attachment page of each old image goes: the file the new site has for it, or nowhere.
// One lookup, shared by expectations.mjs (what check:urls expects) and build-redirects.mjs (what the
// Worker's list holds), so the two can't disagree.
//
// The export manifest (migration/wp-export/media-manifest.json) is keyed by the addresses posts
// used, which are often the wp-content address and not the media bucket address that
// attachment-pages.json records, so a bucket address is not always a key. A page is therefore joined to
// the files that are really in public/media/, in this order:
//   1. the manifest, by the bucket address (http or https);
//   2. a file of the same name (case ignored) in public/media/;
//   3. a file of the same stem: the name without extension, `-scaled`, a size suffix (-1024x538) and
//      WordPress's `-e<digits>` edit suffix, so the .webp or sized copy a post used stands in for the
//      original it was made from.
// Among several candidates the one in the same dated folder as the bucket address wins, then the
// shortest path. The file must exist: the target is always a file the build serves.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { droppedMedia } from './decisions.mjs';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const MANIFEST = path.join(root, 'migration/wp-export/media-manifest.json');
const stemOf = (name) => name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/(-scaled)?(-\d+x\d+)?(-e\d+)?$/, '');

function mediaFiles() {
  const out = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(dir, e.name));
      else out.push('/' + path.relative(path.join(root, 'public'), path.join(dir, e.name)).split(path.sep).join('/'));
    }
  };
  if (existsSync(path.join(root, 'public/media'))) walk(path.join(root, 'public/media'));
  return out;
}

let cached;
/** Map: attachment page -> new file under /media/ (pages without a file are absent). null without a manifest. */
export function attachmentTargets() {
  if (cached !== undefined) return cached;
  if (!existsSync(MANIFEST)) return (cached = null);
  const map = JSON.parse(readFileSync(MANIFEST, 'utf8')).map;
  const pages = JSON.parse(readFileSync(path.join(here, 'attachment-pages.json'), 'utf8')).pages;
  const files = mediaFiles();
  const fileSet = new Set(files);
  const byName = new Map();
  const byStem = new Map();
  for (const f of files) {
    const base = path.posix.basename(f);
    for (const [index, key] of [[byName, base.toLowerCase()], [byStem, stemOf(base)]]) index.set(key, [...(index.get(key) ?? []), f]);
  }
  const result = new Map();
  for (const [page, bucket] of Object.entries(pages)) {
    if (droppedMedia(bucket)) continue;
    const viaManifest = map[bucket] ?? map[bucket.replace('https://', 'http://')];
    if (viaManifest && fileSet.has(viaManifest)) {
      result.set(page, viaManifest);
      continue;
    }
    const base = decodeURIComponent(bucket.split('/').pop());
    const folder = bucket.split('/').slice(-2, -1)[0];
    const candidates = byName.get(base.toLowerCase()) ?? byStem.get(stemOf(base)) ?? [];
    const best = [...candidates].sort((a, b) => Number(b.includes(`/${folder}/`)) - Number(a.includes(`/${folder}/`)) || a.length - b.length || a.localeCompare(b))[0];
    if (best) result.set(page, best);
  }
  return (cached = result);
}
