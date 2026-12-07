// The sponsor screencast (worker/routes/sponsor-video.ts): the switch, failing closed, the GitHub
// sign-in against a MOCK GitHub, the signed cookie, the post's box in each state, sign-out, HTTPS
// and the rate limit. Every request the Worker makes goes to the mocks below (tests/helpers/worker.mjs
// answers anything else with 599): no test reaches github.com or Vimeo. Every secret here is made
// up, and the video's address is a placeholder.
//
// Requests go through node:http rather than site.request: a callback answers with several
// Set-Cookie headers, and the helper keeps one per name. Requests to a public host carry
// X-Forwarded-Proto: https, standing in for the https Cloudflare sees (the route's `isHttps`).
import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createHmac } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { startTestWorker, at, BROWSER } from './helpers/worker.mjs';

const POST = '/blog/screencast-codebase-overview-typescript/';
const BACK = `${POST}#sponsor-video`;
const OTHER_POST = '/blog/screencast-getting-started-with-osmd-for-typescript/';
const PROD = 'opensheetmusicdisplay.org';
const PREVIEW = 'opensheetmusicdisplay-org.example-account.workers.dev';
const COOKIE = '__Host-osmd_sponsor';
const STATE_COOKIE = '__Host-osmd_sv_state';
const MESSAGE_COOKIE = '__Host-osmd_sv_msg';
const SECRETS = {
  SPONSOR_VIDEO: 'on',
  GITHUB_OAUTH_CLIENT_ID: 'Ov23test-production-id',
  GITHUB_OAUTH_CLIENT_SECRET: 'prod-secret-not-real-0000',
  GITHUB_OAUTH_PREVIEW_CLIENT_ID: 'Ov23test-preview-id',
  GITHUB_OAUTH_PREVIEW_CLIENT_SECRET: 'preview-secret-not-real-0000',
  SPONSOR_VIDEO_COOKIE_KEY: 'test-cookie-key-not-real-0123456789abcdef',
  SPONSOR_VIDEO_EMBED_URL: 'https://player.vimeo.com/video/100000000?h=placeholder',
  SPONSOR_VIDEO_ALLOW: '4242, 77',
};
/** The address the page must show to a verified sponsor: the secret plus dnt=1. */
const EMBED_SHOWN = 'https://player.vimeo.com/video/100000000?h=placeholder&amp;dnt=1';
const SPONSOR_ID = 1001;
const ALLOWED_ID = 4242;
const HOUR = 3600_000;

// ---- the mock GitHub, switched by `gh.*` ----
const gh = { token: 'ok', graphql: 'sponsor', revoke: 'ok', exchanges: [], queries: [], revoked: [] };
let tokenCount = 0;
const never = () => new Promise(() => {});
const viewer = (id, sponsoring) => Response.json({ data: { viewer: { databaseId: id }, organization: { viewerIsSponsoring: sponsoring } } });
const outbound = {
  'github.com': async (req) => {
    assert.equal(new URL(req.url).pathname, '/login/oauth/access_token');
    const body = await req.json();
    gh.exchanges.push(body);
    switch (gh.token) {
      case 'down':
        return new Response('unavailable', { status: 500 });
      case 'hang':
        return never();
      case 'redirect':
        return new Response(null, { status: 302, headers: { Location: 'https://github.com/login' } });
      case 'not-json':
        return new Response('<html>maintenance</html>', { headers: { 'Content-Type': 'text/html' } });
      case 'bad-code':
        return Response.json({ error: 'bad_verification_code', error_description: 'The code passed is incorrect or expired.' });
    }
    const known =
      (body.client_id === SECRETS.GITHUB_OAUTH_CLIENT_ID && body.client_secret === SECRETS.GITHUB_OAUTH_CLIENT_SECRET) ||
      (body.client_id === SECRETS.GITHUB_OAUTH_PREVIEW_CLIENT_ID && body.client_secret === SECRETS.GITHUB_OAUTH_PREVIEW_CLIENT_SECRET);
    if (!known) return Response.json({ error: 'incorrect_client_credentials' });
    return Response.json({ access_token: `gho_testtoken${++tokenCount}notreal`, token_type: 'bearer', scope: '' });
  },
  'api.github.com': async (req) => {
    const url = new URL(req.url);
    if (req.method === 'DELETE') {
      const body = await req.json();
      gh.revoked.push({ path: url.pathname, auth: req.headers.get('authorization'), token: body.access_token });
      return gh.revoke === 'ok' ? new Response(null, { status: 204 }) : new Response('nope', { status: 500 });
    }
    assert.equal(url.pathname, '/graphql');
    const body = await req.json();
    gh.queries.push({ auth: req.headers.get('authorization'), ua: req.headers.get('user-agent'), query: body.query });
    switch (gh.graphql) {
      case 'sponsor':
        return viewer(SPONSOR_ID, true);
      case 'not-sponsor':
        return viewer(555, false);
      case 'allowed':
        return viewer(ALLOWED_ID, false);
      case 'unauthorized':
        return Response.json({ message: 'Bad credentials' }, { status: 401 });
      case 'errors':
        return Response.json({ data: { viewer: { databaseId: SPONSOR_ID }, organization: { viewerIsSponsoring: true } }, errors: [{ message: 'Something went wrong' }] });
      case 'insufficient-scopes':
        return Response.json({ data: { viewer: { databaseId: SPONSOR_ID }, organization: null }, errors: [{ type: 'INSUFFICIENT_SCOPES', message: 'Your token has not been granted the required scopes.' }] });
      case 'odd-type':
        return Response.json({ errors: [{ type: 'not a <code>', message: 'x' }] });
      case 'wrong-shape':
        return Response.json({ data: { viewer: { databaseId: '1001' }, organization: { viewerIsSponsoring: 'yes' } } });
      case 'data-null':
        return Response.json({ data: null });
      case 'org-null':
        return Response.json({ data: { viewer: { databaseId: SPONSOR_ID }, organization: null } });
      case 'sponsoring-null':
        return Response.json({ data: { viewer: { databaseId: SPONSOR_ID }, organization: { viewerIsSponsoring: null } } });
      case 'not-json':
        return new Response('<html>unicorn</html>', { headers: { 'Content-Type': 'text/html' } });
      case 'hang':
        return never();
      default:
        throw new Error(`unknown mock ${gh.graphql}`);
    }
  },
};

let site;
let off;
before(async () => {
  [site, off] = await Promise.all([
    startTestWorker({ secrets: SECRETS, outbound, logLevel: 'log' }),
    startTestWorker({ secrets: { ...SECRETS, SPONSOR_VIDEO: 'off' }, outbound }),
  ]);
});
after(() => Promise.all([site?.dispose(), off?.dispose()]));
beforeEach(() => {
  Object.assign(gh, { token: 'ok', graphql: 'sponsor', revoke: 'ok', exchanges: [], queries: [], revoked: [] });
});

/** A Worker of its own with other secrets, disposed after `fn`. */
async function withWorker(options, fn) {
  const worker = await startTestWorker({ outbound, ...options });
  try {
    return await fn(worker);
  } finally {
    await worker.dispose();
  }
}

// ---- requests ----
let ipCount = 0;
/** A fresh visitor address per call site, so one test's requests never count against another's limit. */
const newIp = () => `198.51.${100 + Math.floor(ipCount / 250)}.${(ipCount++ % 250) + 1}`;

/** One request: status, headers (lowercased), every Set-Cookie, body. */
function call(worker, pathname, { method = 'GET', host, ip, cookie, headers = {}, body, plainHttp = false } = {}) {
  const base = new URL(worker.base);
  const all = { 'User-Agent': BROWSER, ...headers };
  if (host) all.Host = host;
  if (host && !plainHttp) all['X-Forwarded-Proto'] = 'https';
  if (ip) all['CF-Connecting-IP'] = ip;
  if (cookie) all.Cookie = cookie;
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: base.hostname, port: base.port, path: pathname, method, headers: all }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, cookies: res.headers['set-cookie'] ?? [], body: data }));
    });
    req.on('error', reject);
    if (body !== undefined) req.write(body);
    req.end();
  });
}

/** The Set-Cookie line for `name`, or undefined. */
const setCookie = (res, name) => res.cookies.find((c) => c.startsWith(`${name}=`));
const cookieValue = (line) => line.split(';')[0].slice(line.indexOf('=') + 1);

/** Login, then the callback with GitHub's code and the state the login handed out. */
async function signIn({ worker = site, host = PROD, ip = newIp(), extraQuery = '' } = {}) {
  const login = await call(worker, '/api/sponsor-video/login', { host, ip });
  assert.equal(login.status, 302, 'login redirects to GitHub');
  const state = new URL(login.headers.location).searchParams.get('state');
  const stateCookie = cookieValue(setCookie(login, STATE_COOKIE));
  const callback = await call(worker, `/api/sponsor-video/callback?code=testcode123&state=${state}${extraQuery}`, {
    host,
    ip,
    cookie: `${STATE_COOKIE}=${stateCookie}`,
  });
  return { login, callback, state, stateCookie };
}

/** A cookie value as the Worker makes it: v1.<expiry>.<HMAC-SHA-256, base64url>. */
function pass(expiry, key = SECRETS.SPONSOR_VIDEO_COOKIE_KEY) {
  const payload = `v1.${expiry}`;
  return `${payload}.${createHmac('sha256', key).update(payload).digest('base64url')}`;
}
const validCookie = () => `${COOKIE}=${pass(Date.now() + HOUR)}`;

/** The post's box and what follows it, as far as the box can reach. */
function box(body) {
  const start = body.indexOf('id="sponsor-video"');
  assert.ok(start > 0, 'the post has its box');
  return body.slice(start, start + 2500);
}

const noVideo = (res, what) => {
  assert.ok(!res.body.includes('player.vimeo.com'), `${what}: no Vimeo address in the page`);
  assert.ok(!res.body.includes('<iframe'), `${what}: no player in the page`);
};

/** What the callback answered: always back to the post, the outcome only in cookies. */
function assertBack(res, what) {
  assert.equal(res.status, 303, what);
  assert.equal(res.headers.location, BACK, `${what}: back to the post, nothing in the address`);
  assert.match(setCookie(res, STATE_COOKIE), /Max-Age=0/, `${what}: the state cookie is deleted`);
}
const message = (res) => {
  const line = setCookie(res, MESSAGE_COOKIE);
  return line && !/Max-Age=0/.test(line) ? cookieValue(line) : undefined;
};

const ownLogs = (worker) => worker.logs.filter((line) => /sponsor-video( closed)?:/.test(line));

// ---- the switch ----

test('switched off: the post is the build as it is, even with a valid cookie', async () => {
  const built = readFileSync(at('dist/blog/screencast-codebase-overview-typescript/index.html'), 'utf8');
  const page = await call(off, POST, { cookie: validCookie() });
  assert.equal(page.status, 200);
  assert.equal(page.body, built, 'byte for byte the built page');
  assert.match(page.body, /The video of this screencast is for OSMD(&#39;|')s sponsors on GitHub/);
  assert.ok(!page.body.includes('/api/sponsor-video/'), 'no sign-in link while off');
  noVideo(page, 'off');
  assert.deepEqual(off.calls.byHost, {}, 'nothing went to GitHub');
});

test('switched off: /api/sponsor-video/* answers exactly as an address no route knows, for every method', async () => {
  for (const method of ['GET', 'HEAD', 'POST', 'PUT', 'DELETE']) {
    for (const p of ['/api/sponsor-video/login', '/api/sponsor-video/callback?code=x&state=y', '/api/sponsor-video/logout', '/api/sponsor-video/x']) {
      const ours = await call(off, p, { method, host: PROD });
      const unknown = await call(off, p.replace('/api/sponsor-video/', '/api/no-such-route/'), { method, host: PROD });
      assert.equal(ours.status, unknown.status, `${method} ${p}`);
      assert.equal(ours.headers['content-type'], unknown.headers['content-type'], `${method} ${p}`);
    }
  }
  assert.deepEqual(off.calls.byHost, {});
});

test('the post goes through the language redirect as before, switch on or off', async () => {
  // Neither post has a translation (src/content/blog/<lang>/), so the redirect leaves both where they
  // are; the post must behave like the other one here, which proves it is asked rather than skipped.
  const headers = { 'Accept-Language': 'de-AT, de', Referer: 'https://example.com/' };
  for (const worker of [off, site]) {
    const ours = await call(worker, POST, { host: PROD, headers, cookie: 'lang=de' });
    const other = await call(worker, OTHER_POST, { host: PROD, headers, cookie: 'lang=de' });
    assert.equal(ours.status, other.status);
    assert.equal(ours.headers.location, other.headers.location);
  }
});

test('wrangler.jsonc ships the switch off and declares the rate limit', () => {
  const config = readFileSync(at('wrangler.jsonc'), 'utf8');
  assert.match(config, /"SPONSOR_VIDEO": "off"/);
  assert.match(config, /"name": "SPONSOR_VIDEO_LIMIT", "namespace_id": "3006", "simple": \{ "limit": 20, "period": 60 \}/);
});

test('on but not configured: 503 for sign-in, the box says it is not available, nothing goes to GitHub', async () => {
  const cases = {
    'no secrets at all': { SPONSOR_VIDEO: 'on' },
    'no cookie key': { ...SECRETS, SPONSOR_VIDEO_COOKIE_KEY: '' },
    'a short cookie key': { ...SECRETS, SPONSOR_VIDEO_COOKIE_KEY: 'short' },
    'no video address': { ...SECRETS, SPONSOR_VIDEO_EMBED_URL: '' },
    'a video address that is not Vimeo': { ...SECRETS, SPONSOR_VIDEO_EMBED_URL: 'https://example.com/video/1' },
    'no production app': { ...SECRETS, GITHUB_OAUTH_CLIENT_SECRET: '' },
  };
  for (const [name, secrets] of Object.entries(cases)) {
    await withWorker({ secrets }, async (worker) => {
      const login = await call(worker, '/api/sponsor-video/login', { host: PROD });
      assert.equal(login.status, 503, `${name}: login`);
      assert.equal(setCookie(login, STATE_COOKIE), undefined, `${name}: no state cookie`);
      assert.match(login.body, /Back to the screencast: http:\/\/opensheetmusicdisplay\.org\/blog\/screencast-codebase-overview-typescript\//);
      assert.equal((await call(worker, '/api/sponsor-video/callback?code=abc&state=def', { host: PROD })).status, 503, `${name}: callback`);
      const page = await call(worker, POST, { host: PROD, cookie: validCookie() });
      assert.equal(page.status, 200);
      assert.match(page.body, /Signing in isn.t available right now/, `${name}: the box says so`);
      assert.ok(!page.body.includes('/api/sponsor-video/login'), `${name}: no sign-in link`);
      noVideo(page, name);
      assert.deepEqual(worker.calls.byHost, {}, `${name}: nothing went to GitHub`);
    });
  }
});

test('without a working rate-limit binding the gate stays closed', async () => {
  // The test replaces the binding with a plain text: no limit() to call, so "missing".
  await withWorker({ secrets: SECRETS, bindings: { SPONSOR_VIDEO_LIMIT: { type: 'plain_text', value: 'none' } }, logLevel: 'warn' }, async (worker) => {
    assert.equal((await call(worker, '/api/sponsor-video/login', { host: PROD })).status, 503);
    const page = await call(worker, POST, { host: PROD, cookie: validCookie() });
    assert.match(page.body, /Signing in isn.t available right now/);
    noVideo(page, 'no binding');
    assert.ok(worker.logs.some((l) => l.includes('SPONSOR_VIDEO_LIMIT') && l.includes('not set')));
  });
});

test('the preview app\'s secrets missing: 503 on the workers.dev address, production unaffected', async () => {
  await withWorker({ secrets: { ...SECRETS, GITHUB_OAUTH_PREVIEW_CLIENT_SECRET: '' } }, async (worker) => {
    assert.equal((await call(worker, '/api/sponsor-video/login', { host: PREVIEW, ip: newIp() })).status, 503);
    const page = await call(worker, POST, { host: PREVIEW, cookie: validCookie() });
    assert.match(page.body, /Signing in isn.t available right now/);
    noVideo(page, 'preview without its app');
    assert.equal((await call(worker, '/api/sponsor-video/login', { host: PROD, ip: newIp() })).status, 302);
  });
});

// ---- the post for everyone who has not signed in ----

test('the post without a cookie: the sign-in box, no player, no GitHub, not cacheable', async () => {
  const res = await call(site, POST, { host: PROD });
  assert.equal(res.status, 200);
  const b = box(res.body);
  assert.match(b, /^id="sponsor-video" class="card um-no-capture ph-no-capture" data-sponsor-video="" role="region" aria-label="Sponsor screencast video" tabindex="-1"/);
  assert.match(b, /<a class="btn btn-primary" href="\/api\/sponsor-video\/login">Sign in with GitHub<\/a>/);
  assert.match(b, /for 24 hours/);
  assert.match(b, /href="\/sponsor\/"/);
  noVideo(res, 'signed out');
  assert.equal(res.headers['cache-control'], 'private, no-store');
  assert.equal(res.headers.vary, 'Cookie');
  for (const name of ['etag', 'last-modified', 'cf-cache-status', 'age']) assert.equal(res.headers[name], undefined, name);
  assert.equal(site.calls.byHost['api.github.com'], undefined, 'a page view never asks GitHub');
  assert.equal(site.calls.byHost['github.com'], undefined);
  // The rest of the page is the build's.
  const built = readFileSync(at('dist/blog/screencast-codebase-overview-typescript/index.html'), 'utf8');
  const before = built.slice(0, built.indexOf('id="sponsor-video"'));
  assert.equal(res.body.slice(0, before.length), before, 'everything before the box is unchanged');
});

test('HEAD of the post: headers only, not cacheable, with or without a valid cookie', async () => {
  for (const cookie of [undefined, validCookie()]) {
    const res = await call(site, POST, { method: 'HEAD', host: PROD, cookie });
    assert.equal(res.status, 200);
    assert.equal(res.body, '');
    assert.equal(res.headers['cache-control'], 'private, no-store');
  }
});

test('a conditional request still gets this visitor\'s box, never a 304', async () => {
  const res = await call(site, POST, { host: PROD, headers: { 'If-None-Match': '*', 'If-Modified-Since': new Date().toUTCString(), Range: 'bytes=0-10' } });
  assert.equal(res.status, 200);
  assert.match(box(res.body), /Sign in with GitHub/);
});

test('other pages are not touched: body and every header as with the switch off', async () => {
  const volatile = new Set(['date', 'cf-ray', 'connection', 'keep-alive']);
  const strip = (headers) => Object.fromEntries(Object.entries(headers).filter(([name]) => !volatile.has(name)));
  for (const p of [OTHER_POST, '/', '/sponsor/']) {
    const on = await call(site, p, { host: PROD });
    const offRes = await call(off, p, { host: PROD });
    assert.equal(on.status, offRes.status, p);
    assert.equal(on.body, offRes.body, p);
    assert.deepEqual(strip(on.headers), strip(offRes.headers), p);
  }
});

test('the build never contains a Vimeo player address', () => {
  const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
      const p = path.join(dir, name);
      return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
    });
  // The privacy policy names the host; no page may hold a player address (…/video/<id>).
  const hits = walk(at('dist')).filter((file) => readFileSync(file, 'utf8').includes('player.vimeo.com/video/'));
  assert.deepEqual(hits, []);
});

// ---- login ----

test('login on the production host: to GitHub with the production app, no scope, a state in a __Host- cookie', async () => {
  const res = await call(site, '/api/sponsor-video/login', { host: PROD, ip: newIp() });
  assert.equal(res.status, 302);
  const to = new URL(res.headers.location);
  assert.equal(to.origin + to.pathname, 'https://github.com/login/oauth/authorize');
  assert.equal(to.searchParams.get('client_id'), SECRETS.GITHUB_OAUTH_CLIENT_ID);
  assert.equal(to.searchParams.get('redirect_uri'), 'https://opensheetmusicdisplay.org/api/sponsor-video/callback');
  assert.equal(to.searchParams.get('scope'), null, 'no scope asked for');
  assert.equal(to.searchParams.get('allow_signup'), 'false');
  const state = to.searchParams.get('state');
  assert.match(state, /^[A-Za-z0-9_-]{43}$/, '32 random bytes');
  const line = setCookie(res, STATE_COOKIE);
  assert.equal(cookieValue(line), state);
  for (const flag of ['Max-Age=600', 'Path=/', 'Secure', 'HttpOnly', 'SameSite=Lax']) assert.ok(line.includes(flag), `${flag} in ${line}`);
  assert.ok(!/Domain=/i.test(line));
  assert.equal(res.headers['cache-control'], 'no-store');
  const again = await call(site, '/api/sponsor-video/login', { host: PROD, ip: newIp() });
  assert.notEqual(new URL(again.headers.location).searchParams.get('state'), state, 'a new state each time');
  assert.equal(site.calls.byHost['github.com'], undefined, 'the login itself calls nobody');
});

test('login on the workers.dev address uses the preview app and its callback', async () => {
  const res = await call(site, '/api/sponsor-video/login', { host: PREVIEW, ip: newIp() });
  assert.equal(res.status, 302);
  const to = new URL(res.headers.location);
  assert.equal(to.searchParams.get('client_id'), SECRETS.GITHUB_OAUTH_PREVIEW_CLIENT_ID);
  assert.equal(to.searchParams.get('redirect_uri'), `https://${PREVIEW}/api/sponsor-video/callback`);
});

test('hosts without an app (a version preview, www.): 503, no sign-in, no video even with a valid cookie, no log line per view', async () => {
  for (const host of [`1a2b3c4d-${PREVIEW}`, `www.${PROD}`, 'opensheetmusicdisplay-org.workers.dev.example.com']) {
    assert.equal((await call(site, '/api/sponsor-video/login', { host, ip: newIp() })).status, 503, host);
    const before = ownLogs(site).length;
    const page = await call(site, POST, { host, cookie: validCookie() });
    assert.match(page.body, /Signing in isn.t available right now/, host);
    noVideo(page, host);
    assert.equal(ownLogs(site).length, before, `${host}: a page view there writes no log line`);
  }
});

test('login ignores every parameter: no redirect_uri, return path or client from the request', async () => {
  const res = await call(site, '/api/sponsor-video/login?redirect_uri=https://evil.example/&return_path=https://evil.example/&client_id=other', { host: PROD, ip: newIp() });
  const to = new URL(res.headers.location);
  assert.equal(to.searchParams.get('redirect_uri'), 'https://opensheetmusicdisplay.org/api/sponsor-video/callback');
  assert.equal(to.searchParams.get('client_id'), SECRETS.GITHUB_OAUTH_CLIENT_ID);
  assert.ok(!res.headers.location.includes('evil'));
});

test('a request a page elsewhere makes in the background is refused before it counts against the limit', async () => {
  const ip = newIp();
  for (let i = 0; i < 25; i++) {
    const res = await call(site, '/api/sponsor-video/login', { host: PROD, ip, headers: { 'Sec-Fetch-Mode': 'no-cors', 'Sec-Fetch-Site': 'cross-site' } });
    assert.equal(res.status, 403);
  }
  assert.equal((await call(site, '/api/sponsor-video/callback?code=a&state=b', { host: PROD, ip, headers: { 'Sec-Fetch-Mode': 'cors' } })).status, 403);
  // 26 refused requests later, a real click still signs in: none of them was counted.
  const click = await call(site, '/api/sponsor-video/login', { host: PROD, ip, headers: { 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Site': 'same-origin' } });
  assert.equal(click.status, 302);
});

test('plain http on a public host: GET goes to https, POST is refused; localhost works over http', async () => {
  const get = await call(site, '/api/sponsor-video/login?x=1', { host: PROD, ip: newIp(), plainHttp: true });
  assert.equal(get.status, 308);
  // wrangler's dev proxy rewrites the scheme of a redirect to its own host into its own (http), so
  // only the rest of the address can be checked here; the route writes https:// by hand.
  assert.match(get.headers.location, /^https?:\/\/opensheetmusicdisplay\.org\/api\/sponsor-video\/login\?x=1$/);
  assert.equal(setCookie(get, STATE_COOKIE), undefined);
  const postRes = await call(site, '/api/sponsor-video/logout', { method: 'POST', host: PROD, plainHttp: true, headers: { Origin: `http://${PROD}` } });
  assert.equal(postRes.status, 403);
  const local = await call(site, '/api/sponsor-video/login', { ip: newIp() });
  assert.equal(local.status, 302);
  assert.match(new URL(local.headers.location).searchParams.get('redirect_uri'), /^http:\/\/127\.0\.0\.1:\d+\/api\/sponsor-video\/callback$/);
});

// ---- the callback ----

test('a sponsor: cookie set, token revoked, never stored or shown; the post then shows the video', async () => {
  const { callback } = await signIn();
  assertBack(callback, 'sponsor');
  // The token exchange: the production app, the code, the fixed callback address.
  assert.equal(gh.exchanges.length, 1);
  assert.deepEqual(gh.exchanges[0], {
    client_id: SECRETS.GITHUB_OAUTH_CLIENT_ID,
    client_secret: SECRETS.GITHUB_OAUTH_CLIENT_SECRET,
    code: 'testcode123',
    redirect_uri: 'https://opensheetmusicdisplay.org/api/sponsor-video/callback',
  });
  // One question, with the visitor's token, about the viewer's own sponsorship of the organization
  // (never a maintainer's list, which would hide private sponsors).
  assert.equal(gh.queries.length, 1);
  const token = `gho_testtoken${tokenCount}notreal`;
  assert.equal(gh.queries[0].auth, `Bearer ${token}`);
  assert.match(gh.queries[0].query, /organization\(login: "opensheetmusicdisplay"\) \{ viewerIsSponsoring \}/);
  assert.match(gh.queries[0].query, /viewer \{ databaseId \}/);
  assert.ok(!/sponsorshipsAsMaintainer|isSponsoredBy|sponsorsListing/.test(gh.queries[0].query));
  assert.ok(gh.queries[0].ua, 'GitHub requires a User-Agent');
  // GitHub is asked to revoke it right after, with the app's credentials.
  assert.equal(gh.revoked.length, 1);
  assert.equal(gh.revoked[0].path, `/applications/${SECRETS.GITHUB_OAUTH_CLIENT_ID}/token`);
  assert.equal(gh.revoked[0].token, token);
  assert.equal(gh.revoked[0].auth, `Basic ${Buffer.from(`${SECRETS.GITHUB_OAUTH_CLIENT_ID}:${SECRETS.GITHUB_OAUTH_CLIENT_SECRET}`).toString('base64')}`);
  // The pass for 24 hours; no message.
  const line = setCookie(callback, COOKIE);
  for (const flag of ['Max-Age=86400', 'Path=/', 'Secure', 'HttpOnly', 'SameSite=Lax']) assert.ok(line.includes(flag), `${flag} in ${line}`);
  const value = cookieValue(line);
  assert.match(value, /^v1\.\d{13}\.[A-Za-z0-9_-]{43}$/, 'only a time and a signature');
  assert.ok(Math.abs(Number(value.split('.')[1]) - (Date.now() + 24 * HOUR)) < 60_000, 'valid for 24 hours');
  assert.equal(message(callback), undefined);
  assert.ok(!JSON.stringify(callback).includes(token), 'the token is nowhere in the answer');
  // The post with the cookie: the player, the sign-out button, not cacheable.
  const page = await call(site, POST, { host: PROD, cookie: `${COOKIE}=${value}` });
  const b = box(page.body);
  assert.ok(b.includes(`<iframe src="${EMBED_SHOWN}"`), 'the player, with dnt=1');
  assert.match(b, /title="Screencast: Codebase overview \(Typescript\)"/);
  assert.match(b, /<span>Signed in with GitHub\.<\/span>/);
  assert.match(page.body, /<form method="post" action="\/api\/sponsor-video\/logout"[^>]*>.*<button type="submit" class="btn btn-secondary">Sign out<\/button><\/form>/s);
  assert.equal(page.headers['cache-control'], 'private, no-store');
  assert.equal(gh.queries.length, 1, 'watching asks GitHub nothing more');
  assert.ok(ownLogs(site).some((l) => l.includes('sponsor-video: sponsor')));
});

test('a non-sponsor: no pass, the token revoked, the outcome in a 60-second cookie (not the address), shown once', async () => {
  gh.graphql = 'not-sponsor';
  const { callback } = await signIn();
  assertBack(callback, 'not a sponsor');
  assert.equal(setCookie(callback, COOKIE), undefined);
  assert.equal(gh.revoked.length, 1);
  const line = setCookie(callback, MESSAGE_COOKIE);
  assert.equal(cookieValue(line), 'not-sponsor');
  for (const flag of ['Max-Age=60', 'Path=/', 'Secure', 'HttpOnly', 'SameSite=Lax']) assert.ok(line.includes(flag), `${flag} in ${line}`);
  const page = await call(site, POST, { host: PROD, cookie: `${MESSAGE_COOKIE}=not-sponsor` });
  const b = box(page.body);
  assert.match(b, /doesn.t sponsor OSMD right now/);
  assert.match(b, /href="\/api\/sponsor-video\/login">Sign in with GitHub again</);
  assert.match(b, /href="\/sponsor\/"/);
  assert.match(b, /mailto:support@opensheetmusicdisplay.org/);
  noVideo(page, 'not a sponsor');
  assert.match(setCookie(page, MESSAGE_COOKIE), /Max-Age=0/, 'the page deletes the message once shown');
  // The old address parameter means nothing any more.
  assert.match(box((await call(site, `${POST}?video=not-sponsor`, { host: PROD })).body), /The video of this screencast is for OSMD.s sponsors on GitHub.<\/strong> Sign in/);
});

test('an unknown message cookie shows the sign-in box', async () => {
  const page = await call(site, POST, { host: PROD, cookie: `${MESSAGE_COOKIE}=<b>x</b>` });
  assert.match(box(page.body), /Sign in with GitHub<\/a>/);
  assert.ok(!page.body.includes('<b>x</b>'), 'the cookie\'s text is never written into the page');
});

test('an allowlisted GitHub id passes without sponsoring; another id does not', async () => {
  gh.graphql = 'allowed';
  const { callback } = await signIn();
  assert.ok(setCookie(callback, COOKIE), 'the allowlisted id gets the cookie');
  assert.ok(ownLogs(site).some((l) => l.includes('sponsor-video: allowed')));
  gh.graphql = 'not-sponsor'; // id 555, not in the list
  const second = await signIn();
  assert.equal(setCookie(second.callback, COOKIE), undefined);
});

test('the allow list takes whole numbers only, separated by commas or spaces', async () => {
  const cases = [
    [undefined, false],
    ['', false],
    ['4242abc, x, -4242, 4242.0', false],
    [' 77 ,\n4242 ', true],
    ['4242', true],
  ];
  for (const [allow, passes] of cases) {
    const secrets = { ...SECRETS };
    if (allow === undefined) delete secrets.SPONSOR_VIDEO_ALLOW;
    else secrets.SPONSOR_VIDEO_ALLOW = allow;
    await withWorker({ secrets }, async (worker) => {
      gh.graphql = 'allowed';
      const { callback } = await signIn({ worker });
      assert.equal(Boolean(setCookie(callback, COOKIE)), passes, JSON.stringify(allow));
    });
  }
});

test('the preview app signs in on the workers.dev address with its own credentials', async () => {
  const { callback } = await signIn({ host: PREVIEW });
  assertBack(callback, 'preview');
  assert.equal(gh.exchanges[0].client_id, SECRETS.GITHUB_OAUTH_PREVIEW_CLIENT_ID);
  assert.equal(gh.exchanges[0].redirect_uri, `https://${PREVIEW}/api/sponsor-video/callback`);
  assert.equal(gh.revoked[0].path, `/applications/${SECRETS.GITHUB_OAUTH_PREVIEW_CLIENT_ID}/token`);
  assert.ok(setCookie(callback, COOKIE));
});

test('a wrong, missing or malformed state: "try again", nothing asked of GitHub', async () => {
  const ip = newIp();
  const login = await call(site, '/api/sponsor-video/login', { host: PROD, ip });
  const good = cookieValue(setCookie(login, STATE_COOKIE));
  const cases = {
    'state differs from the cookie': { query: `code=c1&state=${'A'.repeat(43)}`, cookie: `${STATE_COOKIE}=${good}` },
    'no state parameter': { query: 'code=c1', cookie: `${STATE_COOKIE}=${good}` },
    'both empty': { query: 'code=c1&state=', cookie: `${STATE_COOKIE}=` },
    'a malformed cookie equal to the parameter': { query: 'code=c1&state=abc', cookie: `${STATE_COOKIE}=abc` },
  };
  for (const [name, { query, cookie }] of Object.entries(cases)) {
    const res = await call(site, `/api/sponsor-video/callback?${query}`, { host: PROD, ip, cookie });
    assertBack(res, name);
    assert.equal(setCookie(res, COOKIE), undefined, name);
    assert.equal(message(res), 'retry', name);
  }
  assert.equal(gh.exchanges.length + gh.queries.length, 0, 'GitHub was never asked');
  assert.ok(ownLogs(site).some((l) => l.includes('sponsor-video: bad-state')));
  const page = await call(site, POST, { host: PROD, cookie: `${MESSAGE_COOKIE}=retry` });
  assert.match(box(page.body), /The check with GitHub didn.t work/);
  noVideo(page, 'retry');
});

test('a callback without any state cookie (a link from elsewhere): back to the post, no message, not counted', async () => {
  const ip = newIp();
  for (let i = 0; i < 25; i++) {
    const res = await call(site, `/api/sponsor-video/callback?code=c${i}&state=x`, { host: PROD, ip });
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, BACK);
    assert.deepEqual(res.cookies, [], 'no cookie set or deleted');
  }
  assert.equal(gh.exchanges.length + gh.queries.length, 0, 'GitHub was never asked');
  assert.equal((await call(site, '/api/sponsor-video/login', { host: PROD, ip })).status, 302, '25 of them later the limit is untouched');
});

test('hidden iframes on a page elsewhere don\'t use up a reader\'s limit; their own click still signs in', async () => {
  const ip = newIp();
  const frame = { 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Dest': 'iframe', 'Sec-Fetch-Site': 'cross-site' };
  for (let i = 0; i < 20; i++) assert.equal((await call(site, '/api/sponsor-video/login', { host: PROD, ip, headers: frame })).status, 403);
  assert.equal((await call(site, '/api/sponsor-video/callback?code=a&state=b', { host: PROD, ip, headers: frame, cookie: `${STATE_COOKIE}=${'A'.repeat(43)}` })).status, 403);
  const click = await call(site, '/api/sponsor-video/login', { host: PROD, ip, headers: { 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Site': 'same-origin' } });
  assert.equal(click.status, 302);
});

test('the message cookie is deleted by a GET of the post, not by a HEAD', async () => {
  const head = await call(site, POST, { method: 'HEAD', host: PROD, cookie: `${MESSAGE_COOKIE}=not-sponsor` });
  assert.equal(setCookie(head, MESSAGE_COOKIE), undefined);
  const get = await call(site, POST, { host: PROD, cookie: `${MESSAGE_COOKIE}=not-sponsor` });
  assert.match(setCookie(get, MESSAGE_COOKIE), /Max-Age=0/);
});

test('cancelled at GitHub (error=access_denied): its own message, no GitHub call', async () => {
  const ip = newIp();
  const login = await call(site, '/api/sponsor-video/login', { host: PROD, ip });
  const state = cookieValue(setCookie(login, STATE_COOKIE));
  const res = await call(site, `/api/sponsor-video/callback?error=access_denied&state=${state}`, { host: PROD, ip, cookie: `${STATE_COOKIE}=${state}` });
  assertBack(res, 'cancelled');
  assert.equal(message(res), 'cancelled');
  assert.equal(gh.exchanges.length, 0);
  const page = await call(site, POST, { host: PROD, cookie: `${MESSAGE_COOKIE}=cancelled` });
  assert.match(box(page.body), /You cancelled the sign-in at GitHub/);
});

test('GitHub failures and odd answers end in "try again" without a pass; a token that was issued is still revoked', async () => {
  const cases = [
    { name: 'token endpoint 500', token: 'down', revoked: 0, log: 'github token 500' },
    { name: 'token endpoint redirects', token: 'redirect', revoked: 0, log: 'github token 302' },
    { name: 'token endpoint answers HTML', token: 'not-json', revoked: 0, log: 'github token no token' },
    { name: 'token endpoint error code', token: 'bad-code', revoked: 0, log: 'github token bad_verification_code' },
    { name: 'GraphQL 401', graphql: 'unauthorized', revoked: 1, log: 'github graphql 401' },
    { name: 'GraphQL errors next to data', graphql: 'errors', revoked: 1, log: 'github graphql errors' },
    { name: 'GraphQL error with a type', graphql: 'insufficient-scopes', revoked: 1, log: 'github graphql errors INSUFFICIENT_SCOPES' },
    { name: 'GraphQL answer of the wrong types', graphql: 'wrong-shape', revoked: 1, log: 'github graphql unexpected answer' },
    { name: 'GraphQL data null', graphql: 'data-null', revoked: 1, log: 'github graphql unexpected answer' },
    { name: 'GraphQL organization null', graphql: 'org-null', revoked: 1, log: 'github graphql unexpected answer' },
    { name: 'GraphQL viewerIsSponsoring null', graphql: 'sponsoring-null', revoked: 1, log: 'github graphql unexpected answer' },
    { name: 'GraphQL answers HTML', graphql: 'not-json', revoked: 1, log: 'github graphql unreadable' },
  ];
  for (const c of cases) {
    Object.assign(gh, { token: c.token ?? 'ok', graphql: c.graphql ?? 'sponsor', exchanges: [], queries: [], revoked: [] });
    const { callback } = await signIn();
    assertBack(callback, c.name);
    assert.equal(setCookie(callback, COOKIE), undefined, `${c.name}: no pass`);
    assert.equal(message(callback), 'retry', c.name);
    assert.equal(gh.revoked.length, c.revoked, `${c.name}: revoked`);
    assert.ok(ownLogs(site).some((l) => l.includes(`sponsor-video: ${c.log}`)), `${c.name}: logged "${c.log}"`);
  }
});

test('a GraphQL error type that is not a plain code stays out of the log', async () => {
  gh.graphql = 'odd-type';
  await signIn();
  assert.ok(!ownLogs(site).some((l) => l.includes('<code>')));
});

test('GitHub not answering in time, at either step: "try again" after the timeout', async () => {
  for (const [step, mock] of [['token', { token: 'hang' }], ['graphql', { graphql: 'hang' }]]) {
    Object.assign(gh, { token: 'ok', graphql: 'sponsor', revoked: [], queries: [] }, mock);
    const started = Date.now();
    const { callback } = await signIn();
    assertBack(callback, step);
    assert.equal(setCookie(callback, COOKIE), undefined);
    assert.ok(Date.now() - started < 15_000);
    assert.equal(gh.revoked.length, step === 'token' ? 0 : 1, `${step}: revoked only when a token was issued`);
    assert.ok(ownLogs(site).some((l) => l.includes(`sponsor-video: github ${step} unreachable`)));
  }
});

test('a failed revoke is logged and does not take the video from a sponsor', async () => {
  gh.revoke = 'fail';
  const { callback } = await signIn();
  assert.ok(setCookie(callback, COOKIE));
  assert.ok(ownLogs(site).some((l) => l.includes('sponsor-video: github revoke 500')));
});

test('the callback sends the visitor to the post only, whatever the query says', async () => {
  const { callback } = await signIn({ extraQuery: '&next=https://evil.example/&return_path=//evil.example&redirect_uri=https://evil.example/' });
  assertBack(callback, 'extra parameters');
});

// ---- the cookie ----

test('expired, forged, tampered, malformed or too-long cookies get the sign-in box', async () => {
  const now = Date.now();
  const good = pass(now + HOUR);
  const [, goodExpiry, goodSig] = good.split('.');
  const cases = {
    expired: pass(now - 1000),
    'signed with another key': pass(now + HOUR, 'another-key-not-real-0123456789abcdef'),
    'expiry changed': `v1.${Number(goodExpiry) + 1000}.${goodSig}`,
    'other version': `v2.${goodExpiry}.${goodSig}`,
    'no signature': `v1.${goodExpiry}.`,
    'signature cut': good.slice(0, -2),
    'longer than 24 hours (not made by the Worker)': pass(now + 24 * HOUR + 60_000),
    garbage: 'yes-i-am-a-sponsor',
    empty: '',
  };
  for (const [name, value] of Object.entries(cases)) {
    const res = await call(site, POST, { host: PROD, cookie: `${COOKIE}=${value}` });
    assert.match(box(res.body), /Sign in with GitHub/, name);
    noVideo(res, name);
  }
  assert.ok((await call(site, POST, { host: PROD, cookie: `${COOKIE}=${good}` })).body.includes(EMBED_SHOWN), 'the good one, for contrast');
});

test('the expiry boundary: just under 24 hours ahead is accepted, just over is refused', async () => {
  const now = Date.now();
  assert.ok((await call(site, POST, { host: PROD, cookie: `${COOKIE}=${pass(now + 24 * HOUR - 60_000)}` })).body.includes(EMBED_SHOWN));
  noVideo(await call(site, POST, { host: PROD, cookie: `${COOKIE}=${pass(now + 24 * HOUR + 60_000)}` }), 'over 24 hours');
  noVideo(await call(site, POST, { host: PROD, cookie: `${COOKIE}=${pass(now - 1)}` }), 'just expired');
});

test('only the signature\'s canonical spelling is accepted', async () => {
  // The last of 43 base64url characters carries two unused bits: three other spellings decode alike.
  const good = pass(Date.now() + HOUR);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const last = alphabet.indexOf(good.at(-1));
  for (const flip of [1, 2, 3]) {
    const variant = good.slice(0, -1) + alphabet[last ^ flip];
    noVideo(await call(site, POST, { host: PROD, cookie: `${COOKIE}=${variant}` }), `variant ${flip}`);
  }
});

test('a valid cookie wins over a message', async () => {
  const res = await call(site, POST, { host: PROD, cookie: `${validCookie()}; ${MESSAGE_COOKIE}=not-sponsor` });
  assert.ok(res.body.includes(EMBED_SHOWN));
  assert.ok(!res.body.includes('right now'));
});

// ---- sign-out and the other addresses ----

test('sign-out: a same-origin POST deletes the cookie; other origins, no origin and GET are refused', async () => {
  const origin = `http://${PROD}`;
  const ok = await call(site, '/api/sponsor-video/logout', { method: 'POST', host: PROD, headers: { Origin: origin, 'Sec-Fetch-Site': 'same-origin' } });
  assert.equal(ok.status, 303);
  assert.equal(ok.headers.location, BACK);
  assert.match(setCookie(ok, COOKIE), /^__Host-osmd_sponsor=; Max-Age=0; Path=\/; Secure; HttpOnly; SameSite=Lax$/);
  const refused = {
    'another origin': { Origin: 'https://evil.example' },
    'no origin': {},
    'cross-site fetch': { Origin: origin, 'Sec-Fetch-Site': 'cross-site' },
  };
  for (const [name, headers] of Object.entries(refused)) {
    const res = await call(site, '/api/sponsor-video/logout', { method: 'POST', host: PROD, headers });
    assert.equal(res.status, 403, name);
    assert.equal(setCookie(res, COOKIE), undefined, name);
    assert.match(res.body, /Back to the screencast: /, name);
  }
  const get = await call(site, '/api/sponsor-video/logout', { host: PROD });
  assert.equal(get.status, 405);
  assert.equal(get.headers.allow, 'POST');
});

test('wrong methods and unknown addresses under /api/sponsor-video/, with the way back named', async () => {
  const res = await call(site, '/api/sponsor-video/login', { method: 'POST', host: PROD });
  assert.equal(res.status, 405);
  assert.match(res.body, /Back to the screencast: http:\/\/opensheetmusicdisplay\.org\/blog\/screencast-codebase-overview-typescript\//);
  assert.equal((await call(site, '/api/sponsor-video/callback', { method: 'POST', host: PROD })).status, 405);
  assert.equal((await call(site, '/api/sponsor-video/other', { host: PROD })).status, 404);
  assert.equal((await call(site, '/api/sponsor-video', { host: PROD })).status, 404);
});

test('rate limit: 20 sign-in requests a minute per address, then 429; another address is not affected', async () => {
  const ip = '203.0.113.77';
  const statuses = [];
  for (let i = 0; i < 40 && !statuses.includes(429); i++) {
    statuses.push((await call(site, '/api/sponsor-video/login', { host: PROD, ip })).status);
  }
  const first = statuses.indexOf(429);
  assert.ok(first >= 20, `429 after ${first} requests: the limit is 20`);
  const limited = await call(site, '/api/sponsor-video/callback?code=a&state=b', { host: PROD, ip, cookie: `${STATE_COOKIE}=${'A'.repeat(43)}` });
  assert.equal(limited.status, 429, 'the callback counts against the same limit');
  assert.equal(limited.headers['retry-after'], '60');
  assert.match(limited.body, /Back to the screencast: /);
  assert.equal((await call(site, '/api/sponsor-video/login', { host: PROD, ip: '203.0.113.78' })).status, 302);
});

// Last: everything the Worker logged in this file.
test('the logs hold no secret, token, code, id or video address', () => {
  // Wrangler's own start-up table lists each test binding with its (made-up) value: not the
  // Worker's output, so it is left out. Everything else written while the Worker ran counts.
  const logs = site.logs.filter((line) => !/^\s*env\.[A-Z_]+ \(/.test(line)).join('\n');
  for (const secret of [SECRETS.GITHUB_OAUTH_CLIENT_SECRET, SECRETS.GITHUB_OAUTH_PREVIEW_CLIENT_SECRET, SECRETS.SPONSOR_VIDEO_COOKIE_KEY, 'gho_testtoken', 'testcode123', 'player.vimeo.com']) {
    assert.ok(!logs.includes(secret), `"${secret}" in the logs`);
  }
  const own = ownLogs(site);
  assert.ok(own.length > 0, 'the outcomes were logged');
  for (const line of own) assert.ok(!line.includes(String(SPONSOR_ID)) && !line.includes(String(ALLOWED_ID)), line);
});
