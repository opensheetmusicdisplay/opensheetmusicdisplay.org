// The home page's numbers (src/data/stats.ts) are fetched at build time. Whatever GitHub and npm
// answer, or fail to answer, getStats() resolves: live numbers when all four answers make sense,
// else the fallback set. So a rate-limited or offline CI run builds, with the fallback numbers.
// Node reads the TypeScript file as it is (type stripping, Node 22.18+). Each case imports a fresh
// copy of the module, which caches its answer per process.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const MODULE = new URL('../src/data/stats.ts', import.meta.url).href;
let copy = 0;

/** getStats() with `fetch` answered by `answer(url)`. */
async function statsWith(answer) {
  const realFetch = globalThis.fetch;
  const realWarn = console.warn;
  const warnings = [];
  globalThis.fetch = async (url, init) => answer(String(url), init);
  console.warn = (...args) => warnings.push(args.join(' '));
  // AbortSignal.timeout's timer doesn't hold the process open: with every other fetch answered
  // at once, Node 22's test runner would end the file while the timeout still runs.
  const hold = setInterval(() => {}, 1000);
  try {
    const { getStats } = await import(`${MODULE}?case=${++copy}`);
    return { stats: await getStats(), warnings };
  } finally {
    clearInterval(hold);
    globalThis.fetch = realFetch;
    console.warn = realWarn;
  }
}

const json = (body, init = {}) =>
  new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' }, ...init });

/** What the four sources answer on a good day. */
function good(url) {
  if (url.includes('api.npmjs.org')) return json({ downloads: 190000, start: '2026-10-20', end: '2026-11-18' });
  if (url.includes('registry.npmjs.org'))
    return json({
      'dist-tags': { latest: '7.8.1', next: '9.0.0-rc.1' },
      time: { '7.8.0': '2026-11-07T22:10:00.000Z', '7.8.1': '2026-11-12T19:39:44.207Z', '9.0.0-rc.1': '2026-11-20T10:00:00.000Z' },
    });
  if (url.endsWith('/repos/opensheetmusicdisplay/opensheetmusicdisplay')) return json({ stargazers_count: 2100 });
  if (url.includes('/contributors'))
    return json([{}], {
      headers: { link: '<https://api.github.com/x?per_page=1&page=2>; rel="next", <https://api.github.com/x?per_page=1&page=61>; rel="last"' },
    });
  throw new Error(`unexpected request ${url}`);
}

test('live numbers when every source answers', async () => {
  const { stats, warnings } = await statsWith(good);
  assert.equal(stats.stars, 2100);
  assert.equal(stats.contributors, 61);
  assert.equal(stats.npmMonthly, 190000);
  assert.equal(stats.npmWindow, '2026-10-20 to 2026-11-18');
  assert.equal(stats.latest, '7.8.1', 'the latest tag, not a newer pre-release');
  assert.equal(stats.released, '2026-11-12', 'the publish day of the latest tag, not of a newer pre-release');
  assert.deepEqual(warnings, []);
});

// The versions in these mocks (7.8.1, 9.0.0-rc.1) are made up on purpose: the real ones change with
// every release, and a test that names one breaks on the next.
const fallbackCases = {
  'GitHub rate limit (403)': (url) =>
    url.includes('api.github.com') ? json({ message: 'API rate limit exceeded' }, { status: 403 }) : good(url),
  'npm down (503)': (url) => (url.includes('npmjs') ? new Response('down', { status: 503 }) : good(url)),
  'no network': () => {
    throw new TypeError('fetch failed');
  },
  'a timeout': (url, init) =>
    new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason))),
  'HTML instead of JSON': () => new Response('<!doctype html><p>Unicorn</p>', { status: 200 }),
  'JSON without the numbers': (url) => (url.endsWith('/repos/opensheetmusicdisplay/opensheetmusicdisplay') ? json({}) : good(url)),
  'a version that is no version': (url) =>
    url.includes('registry.npmjs.org') ? json({ 'dist-tags': { latest: null }, time: {} }) : good(url),
  'no latest tag': (url) => (url.includes('registry.npmjs.org') ? json({ time: { '7.8.1': '2026-11-12T19:39:44.207Z' } }) : good(url)),
  'no publish time for the latest version': (url) =>
    url.includes('registry.npmjs.org') ? json({ 'dist-tags': { latest: '7.8.1' }, time: { '7.8.0': '2026-11-07T22:10:00.000Z' } }) : good(url),
  'a publish time that is no date': (url) =>
    url.includes('registry.npmjs.org') ? json({ 'dist-tags': { latest: '7.8.1' }, time: { '7.8.1': 'yesterday' } }) : good(url),
};

for (const [name, answer] of Object.entries(fallbackCases)) {
  test(`fallback numbers on ${name}`, { timeout: 15000 }, async () => {
    const { stats, warnings } = await statsWith(answer);
    assert.equal(typeof stats.stars, 'number');
    assert.ok(Number.isFinite(stats.stars) && stats.stars > 0);
    assert.ok(Number.isFinite(stats.contributors) && stats.contributors > 0);
    assert.ok(Number.isFinite(stats.npmMonthly) && stats.npmMonthly > 0);
    assert.match(stats.latest, /^\d+\.\d+\.\d+$/);
    assert.match(stats.released, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(stats.released)));
    assert.match(stats.asOf, /^\d{4}-\d{2}-\d{2}$/);
    assert.notEqual(stats.stars, 2100, 'not the live answer');
    // The fallback is a snapshot of one day, and no test pins what it says: the version moves with
    // every release. It must be a possible day: not in the future, and not released after it.
    assert.ok(stats.asOf <= new Date().toISOString().slice(0, 10), 'asOf is not in the future');
    assert.ok(stats.released <= stats.asOf, 'the latest version was released on or before asOf');
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /\[stats\] using fallback numbers/);
  });
}
