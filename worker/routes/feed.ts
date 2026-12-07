/**
 * GET /feed/: the blog's RSS feed, at the address WordPress served it. Feed readers and two Zapier
 * zaps poll it. GET /<lang>/feed/: a language's feed of its translated posts
 * (src/pages/[locale]/feed/index.xml.ts), which no zap reads; a language without a translated post
 * has none (404). The build writes each as <address>index.xml; the asset layer would answer the
 * address with an HTML page or nothing, so this route hands out the file as application/rss+xml.
 * Without the slash (/feed, /de/feed) one 301 to the address with it, as WordPress did. A feed
 * never goes through the language redirect: /feed/ is the English feed for every reader, whatever
 * its cookie or browser language says.
 */
import { locales, defaultLocale } from '../../src/i18n/locales';
import type { Env, Route } from '../env';

const FEED = new RegExp(`^(?:/(?:${locales.filter((l) => l !== defaultLocale).join('|')}))?/feed/?$`);

export const feedRoute: Route = {
  match: (url, request) => FEED.test(url.pathname) && (request.method === 'GET' || request.method === 'HEAD'),
  handle: async (request: Request, env: Env) => {
    const url = new URL(request.url);
    if (!url.pathname.endsWith('/')) return new Response(null, { status: 301, headers: { Location: `${url.pathname}/${url.search}` } });
    const asset = await env.ASSETS.fetch(new Request(new URL(`${url.pathname}index.xml`, url).href, { method: request.method }));
    if (!asset.ok) return asset;
    const headers = new Headers(asset.headers);
    headers.set('Content-Type', 'application/rss+xml; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=300');
    return new Response(request.method === 'HEAD' ? null : asset.body, { status: 200, headers });
  },
};
