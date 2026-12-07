// /um/: Usermaven's script and events through our own domain (worker/routes/um.ts, the kit's proxy
// from @phonicscore/astro-kit worker/analytics.ts), against mocks of t.usermaven.com and
// events.usermaven.com. What the privacy policy promises is checked here:
// the visitor's IP address goes along, cookies never do, in either direction, and only the three
// paths the script uses reach Usermaven, only for our workspace, never through a redirect.
import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { startTestWorker } from './helpers/worker.mjs';

const KEY = 'UMtest0000';
const SCRIPT = '/* usermaven lib.js (mock) */ window.__um = 1;';
const XSS = '<html><body><script>alert(document.domain)</script></body></html>';
/** What each mock answers next, and every request it got. */
const upstream = { script: 'ok', events: 'ok' };
const seen = { script: [], events: [] };

const outbound = {
  't.usermaven.com': async (req) => {
    seen.script.push({ url: req.url, method: req.method });
    if (upstream.script === 'down') return new Response('upstream error', { status: 503 });
    if (upstream.script === 'redirect') return new Response(null, { status: 302, headers: { location: 'https://example.com/evil.js' } });
    return new Response(SCRIPT, {
      headers: { 'content-type': 'application/javascript', 'set-cookie': 'tracker=1; Path=/' },
    });
  },
  'events.usermaven.com': async (req) => {
    seen.events.push({ url: req.url, method: req.method, headers: Object.fromEntries(req.headers), body: await req.text() });
    switch (upstream.events) {
      case 'down':
        return new Response('<html>upstream error</html>', { status: 503, headers: { 'content-type': 'text/html' } });
      case 'html400':
        return new Response(XSS, { status: 400, headers: { 'content-type': 'text/html' } });
      case 'redirect':
        return new Response(null, { status: 307, headers: { location: 'https://example.com/collect' } });
      default:
        return Response.json({ status: 'Ok' }, { headers: { 'set-cookie': 'tracker=1; Path=/' } });
    }
  },
  // Where the redirects above point: the Worker must never go there.
  'example.com': async () => new Response('followed', { status: 200 }),
};

let site;
before(async () => (site = await startTestWorker({ secrets: { USERMAVEN_KEY: KEY }, outbound })));
after(() => site?.dispose());
beforeEach(() => {
  upstream.script = upstream.events = 'ok';
  seen.script.length = seen.events.length = 0;
});

const EVENT = JSON.stringify([{ api_key: KEY, event_type: 'demo_play', event_attributes: { lang: 'en' } }]);
const QUERY = `?token=${KEY}&cookie_policy=strict&ip_policy=strict`;
let ipCount = 0;
/** A POST from its own visitor address, so the per-address limit never decides a test but its own. */
const post = (path, { headers = {}, data = EVENT, ip = `192.0.2.${++ipCount}` } = {}) =>
  site.request(path, { method: 'POST', data, headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip, ...headers } });

function assertSafe(res, what) {
  assert.equal(res.headers['x-content-type-options'], 'nosniff', `${what}: nosniff`);
  assert.equal(res.headers['content-security-policy'], "default-src 'none'; sandbox", `${what}: CSP`);
  assert.equal(res.headers['set-cookie'], undefined, `${what}: no cookie`);
}

test("GET /um/lib.js serves Usermaven's script as JavaScript, cached a day, without its cookie", async () => {
  const res = await site.request('/um/lib.js');
  assert.equal(res.status, 200);
  assert.equal(res.body, SCRIPT);
  assert.match(res.headers['content-type'], /^text\/javascript/);
  assert.equal(res.headers['cache-control'], 'public, max-age=86400');
  assertSafe(res, 'lib.js');
  assert.deepEqual(seen.script, [{ url: 'https://t.usermaven.com/lib.js', method: 'GET' }]);
});

test('HEAD /um/lib.js answers without a body', async () => {
  const res = await site.request('/um/lib.js', { method: 'HEAD' });
  assert.equal(res.status, 200);
  assert.equal(res.body, '');
});

test('the script path takes no POST, the event paths no GET', async () => {
  const script = await site.request('/um/lib.js', { method: 'POST', data: 'x' });
  assert.equal(script.status, 405);
  assert.equal(script.headers.allow, 'GET, HEAD');
  for (const path of ['/um/api/v1/event', '/um/api/v1/s2s/event']) {
    const res = await site.request(path + QUERY);
    assert.equal(res.status, 405, path);
    assert.equal(res.headers.allow, 'POST');
    assertSafe(res, path);
  }
  assert.equal(seen.script.length + seen.events.length, 0);
});

test("an event goes to Usermaven with the visitor's IP address, the five headers and the body, nothing else", async () => {
  const res = await post('/um/api/v1/event' + QUERY, {
    ip: '203.0.113.7',
    headers: {
      'Accept-Language': 'de-AT,de;q=0.9',
      Origin: 'https://opensheetmusicdisplay.org',
      Referer: 'https://opensheetmusicdisplay.org/docs/',
      Cookie: 'lang=de',
      Authorization: 'Bearer something',
      'X-Something': 'else',
    },
  });
  assert.equal(res.status, 200);
  assert.deepEqual(JSON.parse(res.body), { status: 'Ok' });
  assert.match(res.headers['content-type'], /^application\/json/);
  assertSafe(res, 'event');

  assert.equal(seen.events.length, 1);
  const [sent] = seen.events;
  assert.equal(sent.method, 'POST');
  assert.equal(sent.url, `https://events.usermaven.com/api/v1/event${QUERY}`);
  assert.equal(sent.body, EVENT);
  assert.equal(sent.headers['x-forwarded-for'], '203.0.113.7');
  assert.equal(sent.headers['accept-language'], 'de-AT,de;q=0.9');
  assert.equal(sent.headers.origin, 'https://opensheetmusicdisplay.org');
  assert.equal(sent.headers.referer, 'https://opensheetmusicdisplay.org/docs/');
  assert.match(sent.headers['content-type'], /^application\/json/);
  assert.ok(sent.headers['user-agent']);
  // Whatever the runtime adds on its own (content-length, encodings) is no data about the visitor;
  // nothing the browser sent beyond the five names goes along.
  for (const name of ['cookie', 'authorization', 'x-something', 'cf-connecting-ip']) {
    assert.equal(sent.headers[name], undefined, `${name} must not go upstream`);
  }
});

test("the script's other event path works the same", async () => {
  const res = await post('/um/api/v1/s2s/event' + QUERY);
  assert.equal(res.status, 200);
  assert.equal(seen.events[0].url, `https://events.usermaven.com/api/v1/s2s/event${QUERY}`);
});

test('the query upstream is always token, cookieless and shortened IP, whatever the browser asked for', async () => {
  await post(`/um/api/v1/event?token=${KEY}&cookie_policy=keep&ip_policy=keep`);
  await post(`/um/api/v1/event?token=${KEY}`);
  await post(`/um/api/v1/event?token=${KEY}&cookie_policy=strict&Cookie_Policy=keep&IP_POLICY=keep&other=1`);
  assert.equal(seen.events.length, 3);
  for (const e of seen.events) assert.equal(new URL(e.url).search, QUERY);
});

test('events for another workspace are refused, in the query or in the body', async () => {
  const foreign = JSON.stringify([{ api_key: 'UMother000', event_type: 'pageview' }]);
  const cases = [
    ['/um/api/v1/event?token=UMother000&cookie_policy=strict&ip_policy=strict', EVENT],
    ['/um/api/v1/event', EVENT], // no token at all
    [`/um/api/v1/event?token=${KEY}&TOKEN=UMother000`, EVENT],
    ['/um/api/v1/event' + QUERY, foreign],
    ['/um/api/v1/event' + QUERY, JSON.stringify([JSON.parse(EVENT)[0], JSON.parse(foreign)[0]])],
    ['/um/api/v1/event' + QUERY, JSON.stringify([{ event_type: 'pageview' }])], // no api_key
    [`/um/api/v1/event?token=${KEY}&api_key=UMother000`, EVENT],
    ['/um/api/v1/event' + QUERY, '[]'],
  ];
  for (const [path, data] of cases) {
    const res = await post(path, { data });
    assert.equal(res.status, 403, `${path} ${data}`);
    assertSafe(res, 'foreign');
  }
  // A body that isn't JSON at all is a bad request, not a foreign workspace.
  const notJson = await post('/um/api/v1/event' + QUERY, { data: 'not json' });
  assert.equal(notJson.status, 400);
  assertSafe(notJson, 'not json');
  assert.equal(seen.events.length, 0);
});

test("what goes upstream is the body as checked: a second api_key can't smuggle another workspace", async () => {
  // JSON.parse keeps the last of two equal keys; the original bytes would still carry the first.
  const dup = `[{"api_key":"UMother000","api_key":"${KEY}","event_type":"pageview"}]`;
  const res = await post('/um/api/v1/event' + QUERY, { data: dup });
  assert.equal(res.status, 200);
  assert.equal(seen.events.length, 1);
  assert.equal(seen.events[0].body, JSON.stringify([{ api_key: KEY, event_type: 'pageview' }]));
  assert.doesNotMatch(seen.events[0].body, /UMother000/);
});

test('another workspace named anywhere in the body is refused', async () => {
  const bodies = [
    [{ api_key: KEY, events: [{ api_key: 'UMother000' }] }],
    [{ api_key: KEY, token: 'UMother000' }],
    [{ api_key: KEY, props: { write_key: 'UMother000' } }],
    [{ api_key: KEY, ctx: [{ apiKey: 'UMother000' }] }],
  ];
  for (const body of bodies) {
    const res = await post('/um/api/v1/event' + QUERY, { data: JSON.stringify(body) });
    assert.equal(res.status, 403, JSON.stringify(body));
  }
  assert.equal(seen.events.length, 0);
});

test('one request carries at most one batch: 20 events pass, 21 do not; nothing but events', async () => {
  const batch = (n) => JSON.stringify(Array.from({ length: n }, (_, i) => ({ api_key: KEY, event_type: `e${i}` })));
  assert.equal((await post('/um/api/v1/event' + QUERY, { data: batch(20) })).status, 200);
  assert.equal((await post('/um/api/v1/event' + QUERY, { data: batch(21) })).status, 413);
  assert.equal((await post('/um/api/v1/event' + QUERY, { data: batch(1500) })).status, 413);
  for (const data of [`[[{"api_key":"${KEY}"}]]`, `[{"api_key":"${KEY}"}, 1]`, `"${KEY}"`, 'null', '42']) {
    assert.equal((await post('/um/api/v1/event' + QUERY, { data })).status, 403, data);
  }
  assert.equal(seen.events.length, 1, 'only the batch of 20 went upstream');
});

test('a body nested deeper than 32 levels is refused, and the Worker answers on', async () => {
  // Built as text: tens of thousands of levels, still under 64 KB.
  const deep = `[{"api_key":"${KEY}","event_type":"pageview","a":${'['.repeat(30000)}${']'.repeat(30000)}}]`;
  const refused = await post('/um/api/v1/event' + QUERY, { data: deep });
  assert.equal(refused.status, 403);
  assertSafe(refused, 'deep');
  assert.equal(seen.events.length, 0);
  assert.equal((await post('/um/api/v1/event' + QUERY)).status, 200);
});

test('a text/plain body (as sendBeacon may send) with our key passes, re-serialized, its content type kept', async () => {
  const sent = `[ { "api_key" : "${KEY}", "event_type" : "pageview" } ]`;
  const res = await post('/um/api/v1/event' + QUERY, { data: sent, headers: { 'Content-Type': 'text/plain;charset=UTF-8' } });
  assert.equal(res.status, 200);
  assert.equal(seen.events[0].body, JSON.stringify(JSON.parse(sent)));
  assert.equal(seen.events[0].headers['content-type'], 'text/plain;charset=UTF-8');
});

test('a browser with Global Privacy Control on is not counted', async () => {
  const res = await post('/um/api/v1/event' + QUERY, { headers: { 'Sec-GPC': '1' } });
  assert.equal(res.status, 204);
  assert.equal(seen.events.length, 0);
});

test('a body larger than any batch of events is refused, declared or chunked', async () => {
  const big = JSON.stringify([{ api_key: KEY, event_type: 'x', pad: 'x'.repeat(64 * 1024) }]);
  const declared = await post('/um/api/v1/event' + QUERY, { data: big });
  assert.equal(declared.status, 413);
  const chunked = await post('/um/api/v1/event' + QUERY, { data: big, headers: { 'Transfer-Encoding': 'chunked' } });
  assert.equal(chunked.status, 413);
  // A small chunked body passes: the counter reads the stream, not the declared length.
  const small = await post('/um/api/v1/event' + QUERY, { headers: { 'Transfer-Encoding': 'chunked' } });
  assert.equal(small.status, 200);
  assert.equal(seen.events.length, 1);
  assert.equal(seen.events[0].body, EVENT);
});

test('an error page from Usermaven never comes back as ours', async () => {
  upstream.events = 'html400';
  const res = await post('/um/api/v1/event' + QUERY);
  assert.equal(res.status, 400);
  assert.equal(res.body, '');
  assert.doesNotMatch(res.headers['content-type'] ?? '', /html/);
  assertSafe(res, '400');
});

test('redirects from Usermaven are never followed: a plain 502', async () => {
  upstream.events = 'redirect';
  const event = await post('/um/api/v1/event' + QUERY);
  assert.equal(event.status, 502);
  assert.equal(event.body, '');
  assert.equal(event.headers.location, undefined);
  upstream.script = 'redirect';
  const script = await site.request('/um/lib.js');
  assert.equal(script.status, 502);
  assert.equal(script.body, '');
  assert.equal(site.calls.byHost['example.com'], undefined, 'nothing went to the redirect target');
});

test('Usermaven down: a plain 502, never its error page', async () => {
  upstream.script = 'down';
  upstream.events = 'down';
  const script = await site.request('/um/lib.js');
  assert.equal(script.status, 502);
  assert.equal(script.body, '');
  const event = await post('/um/api/v1/event' + QUERY);
  assert.equal(event.status, 502);
  assert.equal(event.body, '');
  assertSafe(event, '502');
});

test('no other path under /um/ reaches anyone', async () => {
  const paths = [
    '/um/',
    '/um/lib.js/',
    '/um/lib.json',
    '/um/api/v1/events',
    '/um/api/v2/event',
    '/um/api/v1/event/x',
    '/um/api.abc123?p_xyz=UMtest0000',
    '/um/https://example.com/',
    '/um//events.usermaven.com/api/v1/event',
    '/um/../um/api/v1/event/x',
  ];
  for (const path of paths) {
    for (const method of ['GET', 'POST']) {
      const res = await site.request(path, { method, ...(method === 'POST' ? { data: EVENT } : {}) });
      assert.equal(res.status, 404, `${method} ${path}`);
      assertSafe(res, path);
    }
  }
  // Paths that leave /um/ once the URL is normalized are the rest of the site's business.
  for (const path of ['/um/%2e%2e/api/v1/event', '/um/../api/v1/event', '/um/%2e%2e/um/lib.js?x']) {
    const res = await site.request(path, { method: 'POST', data: EVENT });
    assert.notEqual(res.status, 200, path);
  }
  assert.equal(seen.script.length + seen.events.length, 0);
  assert.deepEqual(site.calls.other, []);
});

/**
 * The local rate limit (miniflare's, which `npm test` runs) counts in windows of the wall clock's
 * minutes: at every full minute all counts start again from 0. Requests that a full minute cuts in
 * two are counted in two windows, so a slow run saw its first 429 only after 100 requests.
 * Runs `measure(n)` (n = 0, then 1: a fresh set of addresses each time) and returns its result once
 * no full minute passed between its first request and its last answer. A run cut by one is thrown
 * away and done again with the next set of addresses, which then starts at most one run's time
 * after that minute began. Within one window the limit is exact, so the tests below pin it at 60.
 */
async function inOneMinute(measure) {
  for (let n = 0; n < 2; n++) {
    const minute = Math.floor(Date.now() / 60_000);
    const result = await measure(n);
    if (Math.floor(Date.now() / 60_000) === minute) return result;
  }
  throw new Error('a full minute passed during both runs: each took longer than 30 seconds');
}

test('one visitor address gets 60 event requests a minute, then 429', async () => {
  const { statuses, forwarded, other } = await inOneMinute(async (n) => {
    // 198.51.100.9 and .10 first, .109 and .110 on a repeat: no other test uses 198.51.100.x.
    const ip = `198.51.100.${9 + 100 * n}`;
    // Upstream events of this run only: a thrown-away run's events stay out of the count.
    const from = seen.events.length;
    const statuses = [];
    for (let i = 0; i < 130 && !statuses.includes(429); i++) {
      statuses.push((await post('/um/api/v1/event' + QUERY, { ip })).status);
    }
    const forwarded = seen.events.length - from;
    const other = (await post('/um/api/v1/event' + QUERY, { ip: `198.51.100.${10 + 100 * n}` })).status;
    return { statuses, forwarded, other };
  });
  const first429 = statuses.indexOf(429);
  assert.equal(first429, 60, `429 after ${first429} requests: the limit is 60`);
  assert.equal(forwarded, first429, 'a refused request reaches nobody');
  assert.equal(other, 200, 'another address is not affected');
});

test('IPv6 addresses count by their /64: two in one /64 share a count, one in another /64 has its own', async () => {
  const { statuses, other } = await inOneMinute(async (n) => {
    const prefix = `2001:db8:${(0xaa + n).toString(16)}`;
    const statuses = [];
    // Alternate two addresses of one /64: together they reach the limit of 60.
    for (let i = 0; i < 130 && !statuses.includes(429); i++) {
      const ip = i % 2 ? `${prefix}:1::1` : `${prefix}:1:ffff:eeee:dddd:2`;
      statuses.push((await post('/um/api/v1/event' + QUERY, { ip })).status);
    }
    const other = (await post('/um/api/v1/event' + QUERY, { ip: `${prefix}:2::1` })).status;
    return { statuses, other };
  });
  const first429 = statuses.indexOf(429);
  // Together the two addresses get 60; counted apart they would get 60 each, the first 429 after 120.
  assert.equal(first429, 60, `429 after ${first429} requests from one /64: the limit is 60`);
  assert.equal(other, 200, 'another /64 is not affected');
});

test('without USERMAVEN_KEY nothing under /um/ goes anywhere: 503, the script included', async () => {
  // A Worker of its own with the variable emptied (wrangler.jsonc ships the workspace's key).
  const bare = await startTestWorker({ secrets: { USERMAVEN_KEY: '' }, outbound });
  try {
    const event = await bare.request('/um/api/v1/event' + QUERY, {
      method: 'POST',
      data: EVENT,
      headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.250' },
    });
    assert.equal(event.status, 503);
    assertSafe(event, 'no key');
    const script = await bare.request('/um/lib.js');
    assert.equal(script.status, 503);
    assert.equal(script.body, '');
    assert.equal(seen.events.length + seen.script.length, 0);
  } finally {
    await bare.dispose();
  }
});
