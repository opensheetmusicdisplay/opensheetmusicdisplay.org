/**
 * /um/*: Usermaven through our own domain, so a visitor's browser talks to opensheetmusicdisplay.org
 * only. The kit's Analytics component (src/layouts/Layout.astro) loads the script from /um/lib.js
 * and sends its events to /um; the kit's proxy (astro-kit worker/analytics.ts, its README
 * "Usermaven proxy") passes exactly those requests on, as on musicxml.tools,
 * opensheetmusiceducation.org, sawti.app and the kit's other sites:
 *
 *   GET, HEAD  /um/lib.js              t.usermaven.com/lib.js, kept a day
 *   POST       /um/api/v1/event        events.usermaven.com/api/v1/event
 *   POST       /um/api/v1/s2s/event    the same, the script's other event path
 *
 * Everything else under /um/ answers 404. What the proxy checks is the kit's, and tests/um.test.mjs
 * holds this site to what the privacy policy promises: only events for our workspace, one batch of
 * at most 20 events and 64 KB a request, the visitor's IP address along in X-Forwarded-For, no
 * cookie in either direction, the query rebuilt as token, cookie_policy=strict and ip_policy=strict,
 * nothing from a browser that sends the Global Privacy Control signal (204), no redirect followed
 * and none of Usermaven's own pages under our domain.
 *
 * What this site sets:
 * - USERMAVEN_KEY, a plain variable in wrangler.jsonc (the key is public in every page), names our
 *   workspace; it must equal the build variable PUBLIC_USERMAVEN_KEY. Until it is set, every
 *   address under /um/ answers 503 and nothing goes anywhere.
 * - ANALYTICS_LIMIT, Cloudflare's rate-limit binding (wrangler.jsonc): event requests per visitor
 *   address and minute, an IPv6 address by its /64; over the limit, 429. Without the binding there
 *   is no limit.
 *
 * Every answer carries the kit's baseline security headers (the same set as public/_headers) and,
 * on top, nosniff and a sandboxing Content-Security-Policy, so nothing from Usermaven can act as a
 * page of ours.
 */
import {
  BASELINE_SECURITY_HEADERS,
  PROXY_HEADERS,
  createAnalyticsProxy,
  type AnalyticsProxy,
} from '@phonicscore/astro-kit/worker/analytics.ts';
import type { Route } from '../env';

/** The kit's proxy for the key the Worker runs with: made on the first request, again only for another key. */
let current: { key: string; proxy: AnalyticsProxy } | undefined;

export const umRoute: Route = {
  // The kit's isAnalyticsPath: everything under /um/.
  match: (url) => url.pathname.startsWith('/um/'),
  handle: async (request, env) => {
    const key = env.USERMAVEN_KEY ?? '';
    if (key === '') {
      return new Response(null, {
        status: 503,
        headers: { ...BASELINE_SECURITY_HEADERS, 'Cache-Control': 'no-store', ...PROXY_HEADERS },
      });
    }
    if (current?.key !== key) current = { key, proxy: createAnalyticsProxy({ key }) };
    return current.proxy.analytics(request, env);
  },
};
