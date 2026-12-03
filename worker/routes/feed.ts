/**
 * GET /feed/: the blog's RSS feed, at the address WordPress served it. Feed readers and two Zapier
 * zaps poll it. The build writes it as /feed/index.xml (src/pages/feed/index.xml.ts); the asset
 * layer would answer /feed/ with an HTML page or nothing, so this route hands out the file as
 * application/rss+xml. /feed (no slash) goes to /feed/, as WordPress did.
 */
import type { Env, Route } from '../env';

const FILE = '/feed/index.xml';

export const feedRoute: Route = {
  match: (url, request) => (url.pathname === '/feed/' || url.pathname === '/feed') && (request.method === 'GET' || request.method === 'HEAD'),
  handle: async (request: Request, env: Env) => {
    const url = new URL(request.url);
    if (url.pathname === '/feed') return new Response(null, { status: 301, headers: { Location: '/feed/' + url.search } });
    const asset = await env.ASSETS.fetch(new Request(new URL(FILE, url).href, { method: request.method }));
    if (!asset.ok) return asset;
    const headers = new Headers(asset.headers);
    headers.set('Content-Type', 'application/rss+xml; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=300');
    return new Response(request.method === 'HEAD' ? null : asset.body, { status: 200, headers });
  },
};
