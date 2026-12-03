/**
 * /um/*: Usermaven through our own domain, so a visitor's browser talks to opensheetmusicdisplay.org
 * only. The kit's Analytics component (src/layouts/Layout.astro) loads the script from /um/lib.js
 * and sends its events to /um; this route passes exactly those requests on, as musicxml.tools,
 * opensheetmusiceducation.org and sawti.app do:
 *
 *   GET, HEAD  /um/lib.js              t.usermaven.com/lib.js, kept a day
 *   POST       /um/api/v1/event        events.usermaven.com/api/v1/event
 *   POST       /um/api/v1/s2s/event    the same, the script's other event path
 *
 * Everything else under /um/ answers 404 (a wrong method on these three paths 405), the upstream
 * hosts are fixed and redirects are never followed (a 3xx counts as a failed upstream), so the
 * route can't be used as an open proxy.
 *
 * Only our own events, and not without limit:
 * - USERMAVEN_KEY (a plain variable in wrangler.jsonc; the key is public in every page) names our
 *   workspace. The query's `token` must be that key, and so must every `api_key`, `apiKey`,
 *   `write_key` and `token` anywhere in the body, and each event carries its own `api_key`;
 *   otherwise 403. Until the variable is set, the event paths forward nothing (503).
 * - One request, at most one batch: the body is one event object or a flat list of them (else
 *   403), at most 20 events (the script sends up to ten; else 413). What goes upstream is the
 *   parsed body serialized again, so Usermaven reads exactly what was checked.
 * - At most UM_LIMIT's count of event requests per visitor address and minute (Cloudflare's
 *   rate-limit binding, counted inside Cloudflare, no outside call), then 429. An IPv6 address
 *   counts by its /64, since one caller usually holds the whole /64. The script sends one request
 *   per batch of up to ten events, so a visitor stays far below it; the margin is for many
 *   visitors behind one address (a school, an office).
 * - The body is read with a byte counter and dropped past 64 KB (413), whatever length it declares.
 *
 * What goes upstream with an event: the checked body (as JSON text), the headers content-type,
 * user-agent, accept-language, origin and referer, and the visitor's IP address from
 * CF-Connecting-IP as X-Forwarded-For. Usermaven's cookieless mode tells visits apart by a hash of
 * the shortened address and the browser. Nothing else: no cookie (the `lang` cookie stays here), no
 * other header. The query is rebuilt from scratch as token, cookie_policy=strict and
 * ip_policy=strict, the cookieless mode and the shortened IP address the privacy policy describes,
 * so no other parameter (in any spelling) reaches Usermaven. A browser that sends the Global
 * Privacy Control signal (Sec-GPC: 1) is not counted: its events stop here with a 204.
 *
 * What comes back: for a 2xx from Usermaven its status and body as JSON; for anything else no body
 * (4xx: the status; 3xx, 5xx or no answer: 502). Never a cookie, and every answer carries nosniff
 * and a sandboxing Content-Security-Policy, so nothing from upstream can act as a page of ours.
 */
import type { Env, Route } from '../env';

const SCRIPT = 'https://t.usermaven.com/lib.js';
const EVENTS = 'https://events.usermaven.com';
const EVENT_PATHS = new Set(['/um/api/v1/event', '/um/api/v1/s2s/event']);
const FORWARDED = ['content-type', 'user-agent', 'accept-language', 'origin', 'referer'];
/** A batch of ten events with their properties is a few KB; anything far larger isn't from the script. */
const MAX_EVENT_BODY = 64 * 1024;
/** The script sends up to ten events a request; twice that leaves room, more is not a batch of its. */
const MAX_EVENTS = 20;
/** Fields that name a workspace, at any depth of the body: every one must be ours. */
const KEY_FIELDS = new Set(['api_key', 'apiKey', 'write_key', 'token']);

const SAFE = {
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; sandbox",
};

function answer(status: number, body: BodyInit | null = null, headers: Record<string, string> = {}): Response {
  return new Response(body, { status, headers: { 'Cache-Control': 'no-store', ...headers, ...SAFE } });
}

async function script(request: Request): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return answer(405, null, { Allow: 'GET, HEAD' });
  let upstream: Response;
  try {
    const init: RequestInit & { cf?: Record<string, unknown> } = {
      redirect: 'manual',
      cf: { cacheEverything: true, cacheTtl: 60 * 60 * 24 },
    };
    upstream = await fetch(SCRIPT, init);
  } catch {
    return answer(502);
  }
  if (upstream.status !== 200) return answer(upstream.status === 404 ? 404 : 502);
  return answer(200, request.method === 'HEAD' ? null : upstream.body, {
    'Content-Type': 'text/javascript; charset=utf-8',
    'Cache-Control': 'public, max-age=86400',
  });
}

/** The body, or null when it is larger than `max` bytes; reading stops at the first byte past it. */
async function readCapped(request: Request, max: number): Promise<Uint8Array<ArrayBuffer> | null> {
  if (!request.body) return new Uint8Array(new ArrayBuffer(0));
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(new ArrayBuffer(size));
  let at = 0;
  for (const chunk of chunks) {
    body.set(chunk, at);
    at += chunk.byteLength;
  }
  return body;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

/** Every field that names a workspace, at any depth, names ours. */
function onlyOurKey(value: unknown, key: string): boolean {
  if (Array.isArray(value)) return value.every((v) => onlyOurKey(v, key));
  if (!isObject(value)) return true;
  return Object.entries(value).every(([name, v]) => (KEY_FIELDS.has(name) ? v === key : onlyOurKey(v, key)));
}

/**
 * The parsed body, or the status to refuse it with: one event object or a flat list of them, at
 * most MAX_EVENTS, each with our key as api_key and no other workspace's key anywhere.
 */
function checkEvents(body: Uint8Array, key: string): { parsed: unknown } | 403 | 413 {
  let data: unknown;
  try {
    data = JSON.parse(new TextDecoder().decode(body));
  } catch {
    return 403;
  }
  const events = Array.isArray(data) ? data : [data];
  if (events.length === 0 || !events.every(isObject)) return 403;
  if (events.length > MAX_EVENTS) return 413;
  if (!events.every((e) => (e as Record<string, unknown>).api_key === key) || !onlyOurKey(events, key)) return 403;
  return { parsed: data };
}

/**
 * What the rate limit counts by: an IPv4 address whole, an IPv6 address by its /64 (one caller
 * usually holds the whole /64, so counting single addresses would give it a fresh count per request).
 */
export function limitKey(ip: string | null): string {
  if (!ip) return 'unknown';
  if (!ip.includes(':')) return ip;
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) return mapped[1];
  const [head, tail = ''] = ip.toLowerCase().split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  // An embedded IPv4 part (::ffff:1.2.3.4) sits in the last 32 bits: never in the first 64.
  const groups = ip.includes('::') ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right] : left;
  return groups.slice(0, 4).map((g) => (g.includes('.') ? g : (parseInt(g, 16) || 0).toString(16))).join(':') + '::/64';
}

async function event(request: Request, url: URL, env: Env): Promise<Response> {
  if (request.method !== 'POST') return answer(405, null, { Allow: 'POST' });
  const key = env.USERMAVEN_KEY ?? '';
  if (!key) return answer(503);
  if (request.headers.get('sec-gpc') === '1') return answer(204);

  // Our workspace only: every `token` in the query, however spelled, is our key.
  const tokens = [...url.searchParams].filter(([name]) => name.toLowerCase() === 'token').map(([, value]) => value);
  if (tokens.length === 0 || tokens.some((t) => t !== key)) return answer(403);

  const ip = request.headers.get('cf-connecting-ip');
  // Without the binding (a deploy that dropped it from wrangler.jsonc) there is no limit: fail open.
  if (env.UM_LIMIT) {
    const { success } = await env.UM_LIMIT.limit({ key: limitKey(ip) });
    if (!success) return answer(429);
  }

  if (Number(request.headers.get('content-length') ?? 0) > MAX_EVENT_BODY) return answer(413);
  const body = await readCapped(request, MAX_EVENT_BODY);
  if (body === null) return answer(413);
  const checked = checkEvents(body, key);
  if (typeof checked === 'number') return answer(checked);

  const query = new URLSearchParams({ token: key, cookie_policy: 'strict', ip_policy: 'strict' });
  const headers = new Headers();
  for (const name of FORWARDED) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (ip) headers.set('x-forwarded-for', ip);

  let upstream: Response;
  try {
    upstream = await fetch(`${EVENTS}${url.pathname.slice('/um'.length)}?${query}`, {
      method: 'POST',
      headers,
      // What was checked, not the bytes as sent: a duplicate field keeps the value the check saw.
      body: JSON.stringify(checked.parsed),
      redirect: 'manual',
    });
  } catch {
    return answer(502);
  }
  if (upstream.status >= 200 && upstream.status < 300) {
    return answer(upstream.status, upstream.status === 204 ? null : upstream.body, {
      'Content-Type': 'application/json; charset=utf-8',
    });
  }
  await upstream.body?.cancel();
  return answer(upstream.status >= 400 && upstream.status < 500 ? upstream.status : 502);
}

export const umRoute: Route = {
  match: (url) => url.pathname.startsWith('/um/'),
  handle: async (request, env) => {
    const url = new URL(request.url);
    if (url.pathname === '/um/lib.js') return script(request);
    if (EVENT_PATHS.has(url.pathname)) return event(request, url, env);
    return answer(404);
  },
};
