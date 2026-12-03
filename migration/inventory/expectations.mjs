// What each inventoried address must do, worked out from decisions.mjs and the entry's own fields
// alone. build.mjs writes the result into the inventories as `decision`; scripts/check-urls.mjs works
// it out again at run time and fails when the committed inventories disagree, so a wrong or stale
// `decision` can't make the check pass.
import { readFileSync } from 'node:fs';
import { attachmentTargets } from './kept-media.mjs';
import { decisionFor, attachmentPageDecision, droppedMedia, droppedMediaDecision, DEMO_BUILDS, LOGO_REDIRECTS, UPLOAD_ALIASES, SITEMAP_TARGET } from './decisions.mjs';

const attachmentBuckets = JSON.parse(readFileSync(new URL('./attachment-pages.json', import.meta.url), 'utf8')).pages;
const logo = new Map([
  ...LOGO_REDIRECTS.map(([from, to, why]) => [from, { action: 'redirect', to, why: `DECIDED: ${why}` }]),
  ...UPLOAD_ALIASES.map(([from, to, why]) => [from, { action: 'redirect', to, why }]),
]);

/** A path under wp-content/uploads. */
export function decideUpload(path) {
  if (logo.has(path)) return logo.get(path);
  if (droppedMedia(path)) return droppedMediaDecision(droppedMedia(path));
  const dir = DEMO_BUILDS.find((d) => path.startsWith(d));
  if (dir && path === `${dir}index.html`)
    return { action: 'redirect', to: dir, why: "the build is a file served without the Worker; the asset layer's own 307 to the folder becomes one 301 (query kept)" };
  if (dir) return { action: 'file', why: 'not redirected: the demo build is served as files at exactly this address' };
  return { action: 'media', why: '301 from migration/wp-export/media-manifest.json' };
}

/** An address of the urls inventory. */
export const decideUrl = (entry) => decisionFor(entry.path, entry.kind);

/** An outside link (path with its query string); `kindOf` says whether a path is a post or page. */
export function decideExternal(pathWithQuery, kindOf) {
  const path = pathWithQuery.split('?')[0];
  if (path.startsWith('/wp-content/uploads/')) return decideUpload(path);
  if (path === '/') return { action: 'keep', why: 'home' };
  if (path === '/funding.json' || path.startsWith('/.well-known/')) return { action: 'file', why: 'static file in public/' };
  return decisionFor(path, kindOf(path));
}

const BLOG = { action: 'redirect', to: '/blog/', why: 'archives go to the blog index' };

/** A technical address. `urls` are the urls.json entries (a short link goes where its page or post goes). */
export function decideTechnical(entry, urls) {
  const { kind } = entry;
  if (kind === 'feed') return { action: 'redirect', to: '/feed/', why: 'one feed, kept at /feed/' };
  if (kind === 'sitemap') return { action: 'redirect', to: SITEMAP_TARGET, why: 'the new sitemap index' };
  if (kind.startsWith('archive:')) return BLOG;
  if (kind === 'short-link:post' || kind === 'short-link:page') {
    const page = urls.find((u) => u.wpId === entry.wpId && u.kind === (kind === 'short-link:post' ? 'post' : 'page'));
    const d = page && decideUrl(page);
    const to = d?.action === 'keep' ? page.path : d?.action === 'redirect' ? d.to : null;
    return to ? { action: 'redirect', to, why: "the post's or page's own target (Worker: legacy-ids.json)" } : { action: 'undecided' };
  }
  if (kind === 'post-extra') return { action: 'redirect', to: entry.post, why: "a post's comment feed or embed page goes to the post (Worker)" };
  if (kind === 'uppercase') return { action: 'redirect', to: entry.to, why: 'one 301 to the lower-case spelling, or the page\'s own rule (Worker)' };
  if (kind === 'wordpress-machine')
    return entry.address === '/index.php' ? { action: 'redirect', to: '/', why: 'the home page' } : { action: 'gone', why: 'plain 410 from the Worker: nothing here ever existed on the new site; a redirect to the home page would tell a scanner there is something to find' };
  if (kind === 'static-file') return { action: 'file', why: 'a file in the build' };
  if (kind === 'attachment-page') return attachmentPageDecision(attachmentTargets()?.has(entry.address) ?? true, attachmentBuckets[entry.address] ?? '');
  return { action: 'undecided' };
}
