// The build-time numbers (src/data/stats.ts, src/data/compare.ts) use GITHUB_TOKEN when the build has
// one (CI hands it the workflow's own token), so they are not rate-limited. The token goes to
// api.github.com only, is never printed, and a token GitHub refuses costs no numbers.
// Test values only: no real token is read, set or needed.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';

const TOKEN = 'test-token-0123456789-not-real';
const base = new URL('../src/data/', import.meta.url).href;
let copy = 0;

const realFetch = globalThis.fetch;
const realWarn = console.warn;
const realEnv = process.env.GITHUB_TOKEN;
afterEach(() => {
  globalThis.fetch = realFetch;
  console.warn = realWarn;
  if (realEnv === undefined) delete process.env.GITHUB_TOKEN;
  else process.env.GITHUB_TOKEN = realEnv;
});

const json = (body, init = {}) => new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' }, ...init });

/** Runs `use(module)` with fetch recording every request: [{ url, authorization }]. */
async function recording(file, answer, use, token = TOKEN) { // token: null = none in the environment
  const sent = [];
  const logged = [];
  if (token === null) delete process.env.GITHUB_TOKEN;
  else process.env.GITHUB_TOKEN = token;
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), authorization: init?.headers?.Authorization });
    return answer(String(url), init);
  };
  console.warn = (...args) => logged.push(args.join(' '));
  const hold = setInterval(() => {}, 1000);
  try {
    await use(await import(`${base}${file}?case=${++copy}`));
  } finally {
    clearInterval(hold);
  }
  return { sent, logged };
}

const week = { start: '2026-12-01', end: '2026-12-07' };
const good = (url) => {
  if (url.includes('api.npmjs.org/downloads/point/last-week/')) {
    const names = url.split('/last-week/')[1].split(',');
    if (names.length === 1) return json({ downloads: 4004, package: names[0], ...week });
    return json(Object.fromEntries(names.map((name) => [name, { downloads: 4001, package: name, ...week }])));
  }
  if (url.includes('api.npmjs.org')) return json({ downloads: 190000, start: '2026-10-20', end: '2026-11-18' });
  if (url.includes('registry.npmjs.org')) return json({ 'dist-tags': { latest: '7.8.1' }, time: { '7.8.1': '2026-11-12T19:39:44.207Z' } });
  if (url.includes('/contributors')) return json([{}], { headers: { link: '<https://api.github.com/x?page=61>; rel="last"' } });
  if (url.includes('api.github.com')) return json({ stargazers_count: 2100 });
  throw new Error(`unexpected request ${url}`);
};

const onlyGithubGetsIt = (sent) => {
  assert.ok(sent.length > 0);
  for (const { url, authorization } of sent) {
    if (new URL(url).hostname === 'api.github.com') assert.equal(authorization, `Bearer ${TOKEN}`, url);
    else assert.equal(authorization, undefined, `${url} must not get the token`);
  }
  assert.ok(sent.some((s) => new URL(s.url).hostname === 'api.github.com'));
  assert.ok(sent.some((s) => new URL(s.url).hostname !== 'api.github.com'));
};

test('stats: the token goes to api.github.com and to no other host', async () => {
  const { sent, logged } = await recording('stats.ts', good, (m) => m.getStats());
  onlyGithubGetsIt(sent);
  assert.deepEqual(logged, []);
});

test('compare: the token goes to api.github.com and to no other host', async () => {
  const { sent, logged } = await recording('compare.ts', good, (m) => m.getPopularity());
  onlyGithubGetsIt(sent);
  assert.equal(sent.filter((s) => s.url.startsWith('https://api.github.com/')).length, 6);
  assert.deepEqual(logged, []);
});

test('no token in the environment: no Authorization header anywhere', async () => {
  for (const file of ['stats.ts', 'compare.ts']) {
    const { sent } = await recording(file, good, (m) => (m.getStats ?? m.getPopularity)(), null);
    assert.ok(sent.length > 0);
    for (const s of sent) assert.equal(s.authorization, undefined, `${file}: ${s.url}`);
  }
});

test('an empty token counts as none', async () => {
  const { sent } = await recording('stats.ts', good, (m) => m.getStats(), '');
  for (const s of sent) assert.equal(s.authorization, undefined);
});

test('a token GitHub refuses (401) costs no numbers: the request is sent again without it', async () => {
  const refuse = (url, init) => (init.headers.Authorization ? json({ message: 'Bad credentials' }, { status: 401 }) : good(url));
  const { sent, logged } = await recording('stats.ts', refuse, async (m) => {
    const stats = await m.getStats();
    assert.equal(stats.stars, 2100, 'live numbers, not the fallback');
  });
  assert.ok(sent.some((s) => s.authorization));
  assert.deepEqual(logged, []);
});

test('the token is never printed: not in the fallback warning, not in an error', async () => {
  const down = () => new Response('no', { status: 503 });
  const { logged } = await recording('stats.ts', down, (m) => m.getStats());
  assert.equal(logged.length, 1);
  assert.match(logged[0], /using fallback numbers/);
  assert.ok(!logged.join('\n').includes(TOKEN));
  const { logged: c } = await recording('compare.ts', down, (m) => m.getPopularity());
  assert.ok(c.length > 0);
  assert.ok(!c.join('\n').includes(TOKEN));
});

test('requestHeaders: only the exact host api.github.com', async () => {
  const { requestHeaders } = await import(`${base}fetch-api.ts?case=${++copy}`);
  assert.equal(requestHeaders('https://api.github.com/repos/x/y', TOKEN).Authorization, `Bearer ${TOKEN}`);
  for (const url of ['https://github.com/x', 'https://api.github.com.evil.example/x', 'https://evil.example/api.github.com', 'https://registry.npmjs.org/x', 'https://api.npmjs.org/x'])
    assert.equal(requestHeaders(url, TOKEN).Authorization, undefined, url);
});
