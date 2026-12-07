/**
 * Addresses of the old WordPress site that a static `_redirects` file can't answer.
 *
 *  1. Short links by id and query-string archives, on `/` and `/index.php`: `?p=<id>` and
 *     `?page_id=<id>` go to the post or page (the id list is worker/routes/legacy-ids.json, written by
 *     migration/inventory/build-redirects.mjs from the WordPress list and, when it is there, the
 *     export's report); `?feed=rss2|rss|atom|rdf` to /feed/; `?cat=`, `?tag=`, `?author=`, `?paged=`,
 *     `?m=` and the date parameters to /blog/. One 301 each; the rest of the query is dropped.
 *     An id we don't know answers 404, like WordPress does for an id that doesn't exist.
 *     `/index.php` without a query goes to `/`.
 *     Also here: month and day archives (/blog/2021/07/) go to /blog/, /blog/<post>/feed/ and /embed/ to
 *     the post, the attachment page of an image to the image's new file (the list is
 *     `attachmentPages` in legacy-ids.json, so it costs no `_redirects` rule), and a path that ends in
 *     a slash, has no file extension and a capital letter (/Contact/) to its lower-case form in one hop.
 *  2. Addresses only a WordPress install has: any `.php` file (wp-login.php, xmlrpc.php,
 *     wp-cron.php, ...), /wp-admin/, /wp-includes/, /wp-json/ and the plugin and theme folders. They
 *     answer a plain 410 Gone, for every method. Why 410 and not a redirect to the home page: a
 *     scanner that is sent to `/` has found something; a 410 tells it and every crawler that the
 *     address is deliberately gone and will not come back, with a few bytes instead of a full 404
 *     page. Why not the 404 page: every miss would render the whole site's template.
 *     /wp-content/uploads/ is not touched here: the media redirects are `_redirects` and the
 *     demo builds are files.
 *
 *  3. /<language>/blog/ and /<language>/blog/<post>/ for the languages the site has: the blog's index
 *     is English, and so is a post until someone translates it (src/content/blog/<lang>/), so a
 *     visitor or crawler who guessed the address gets the English blog index, or the English post. A
 *     302, not a 301: a translation may come, and then the address must not stay cached as moved. A
 *     post the language has (src/i18n/pages.mjs) goes on like every other page of the site: the
 *     language redirect, then the build.
 *
 * Runs before the language redirect and the build (worker/index.ts, route table).
 */
import type { Env, Next, Route } from '../env';
import legacyIds from './legacy-ids.json';
import { locales, defaultLocale, hasPage, localeFromPath, basePath } from '../../src/i18n/locales';

const ids = legacyIds as { posts: Record<string, string>; pages: Record<string, string>; attachmentPages?: Record<string, string>; droppedPosts?: string[] };
/** Own properties only, so `__proto__`, `constructor` and `toString` are no ids. */
const own = (table: Record<string, string> | undefined, key: string): string | undefined => (table && Object.hasOwn(table, key) ? table[key] : undefined);
/** Paths of the posts (/blog/<slug>/), for their feed and embed addresses. */
const postPaths = new Set(Object.values(ids.posts).filter((path) => /^\/blog\/[^/]+\/$/.test(path)));

const GONE_PATHS = [/\.php$/i, /^\/wp-(admin|includes|json)(\/|$)/i, /^\/wp-content\/(plugins|themes)(\/|$)/i, /^\/(readme\.html|license\.txt)$/i];
const isGone = (pathname: string) => pathname !== '/index.php' && GONE_PATHS.some((pattern) => pattern.test(pathname));

const ARCHIVE_PARAMS = ['cat', 'category_name', 'tag', 'author', 'author_name', 'paged', 'm', 'year', 'monthnum', 'day', 'w'];
const FEEDS = new Set(['rss2', 'rss', 'atom', 'rdf', 'feed']);

/** /<language>/blog and everything under it, for each language but the default. */
const LANG_BLOG = new RegExp(`^/(${locales.filter((l) => l !== defaultLocale).join('|')})/blog(/.*)?$`);
/** A translated post's own address, with or without its slash: /de/blog/<post>/ where German has the post. */
function isTranslatedPost(pathname: string): boolean {
  if (!/^\/[a-z]{2}\/blog\/[^/]+\/?$/.test(pathname)) return false;
  const page = basePath(pathname.endsWith('/') ? pathname : `${pathname}/`);
  return hasPage(page, localeFromPath(pathname));
}
/** Where such an address goes: the same post under /blog/, else the blog index. */
function langBlogTarget(pathname: string): string {
  const post = /^\/[a-z]{2}\/blog\/([^/]+)\/?$/.exec(pathname)?.[1];
  const path = post ? `/blog/${post}/` : '';
  return post && postPaths.has(path) ? path : '/blog/';
}

const isFront = (pathname: string) => pathname === '/' || pathname === '/index.php';

/** Where a legacy query string goes: a path or address, or null when it is none of ours. */
function target(url: URL): string | null {
  const { searchParams: q } = url;
  const id = q.get('p') ?? q.get('page_id');
  if (id !== null) return /^\d+$/.test(id) ? own(ids.posts, id) ?? own(ids.pages, id) ?? '' : '';
  if (q.has('attachment_id')) return '';
  const feed = q.get('feed');
  if (feed !== null && FEEDS.has(feed)) return '/feed/';
  if (ARCHIVE_PARAMS.some((name) => q.has(name))) return '/blog/';
  return null;
}

/** Month and day archives of the old blog (/blog/2021/07/, /blog/2021/07/01/; the years too). */
const DATE_ARCHIVE = /^\/blog\/(19|20)\d\d(\/\d\d(\/\d\d)?)?\/?$/;
/** /blog/<slug>/feed/ and /blog/<slug>/embed/: WordPress's comment feed and embed page of a post. */
const POST_EXTRA = /^(\/blog\/[^/]+\/)(feed|embed)\/?$/;
/** A path that WordPress answers in any case: it ends in a slash, has no file extension and has a capital. */
const hasCapital = (pathname: string) => pathname.endsWith('/') && /[A-Z]/.test(pathname) && !/\.[^/]+\/$/.test(pathname) && !pathname.startsWith('/wp-content/');
/** The old attachment page of an image (/blog/<post>/<image>/): WordPress sends it to the file. */
const attachmentTarget = (pathname: string) => own(ids.attachmentPages, pathname.endsWith('/') ? pathname : `${pathname}/`);

/** Where a read-only request to an old address goes, or null when it is none of this route's. */
function pathTarget(pathname: string): string | null {
  if (DATE_ARCHIVE.test(pathname)) return '/blog/';
  const extra = POST_EXTRA.exec(pathname);
  if (extra) return postPaths.has(extra[1]) ? extra[1] : ids.droppedPosts?.includes(extra[1]) ? '/blog/' : null;
  return attachmentTarget(pathname) ?? null;
}

export const legacyRoute: Route = {
  match: (url, request) => {
    if (isGone(url.pathname)) return true;
    if (!['GET', 'HEAD'].includes(request.method)) return false;
    if (pathTarget(url.pathname) !== null || hasCapital(url.pathname) || LANG_BLOG.test(url.pathname)) return true;
    return isFront(url.pathname) && (url.pathname === '/index.php' || target(url) !== null);
  },

  async handle(request: Request, env: Env, next: Next): Promise<Response> {
    const url = new URL(request.url);
    if (isGone(url.pathname)) {
      return new Response('Gone\n', {
        status: 410,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' },
      });
    }
    if (LANG_BLOG.test(url.pathname)) {
      // A translated post is a page of its language like any other: the language cookie, then the
      // build (which adds a missing slash). The 302 is for every other address under /<lang>/blog/.
      if (isTranslatedPost(url.pathname)) return next(request);
      return new Response(null, { status: 302, headers: { location: langBlogTarget(url.pathname) } });
    }
    const byPath = pathTarget(url.pathname);
    if (byPath !== null) return new Response(null, { status: 301, headers: { location: byPath } });
    if (hasCapital(url.pathname)) {
      // One hop whatever the lower-case path is: a page gets a 301 to it, a moved page the 301 of
      // its own rule (not a chain), anything else the plain 404 of the address as it was written.
      const lower = new URL(url.pathname.toLowerCase() + url.search, url);
      const res = await env.ASSETS.fetch(new Request(lower, request));
      if (res.status === 200) return new Response(null, { status: 301, headers: { location: lower.pathname + lower.search } });
      if (res.status === 301 || res.status === 302 || res.status === 307 || res.status === 308) return res;
      return env.ASSETS.fetch(request);
    }
    const to = target(url) ?? '/';
    // An id that isn't ours: the site's 404 page, with a 404.
    if (to === '') return env.ASSETS.fetch(new Request(new URL('/legacy-id-not-found/', url), request));
    return new Response(null, { status: 301, headers: { location: to } });
  },
};
