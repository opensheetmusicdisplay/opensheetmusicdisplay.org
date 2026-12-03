// /compare/'s downloads and stars row (src/data/compare.ts) is read from npm and GitHub at build time.
// Whatever they answer, or fail to answer, getPopularityRow() resolves: live numbers when the answers
// make sense, else the fallback set of that part (npm and GitHub fall back separately). So a
// rate-limited or offline CI run builds. Node reads the TypeScript file as it is (type stripping,
// Node 22.18+). Each case imports a fresh copy of the module, which caches its answer per process.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const MODULE = new URL('../src/data/compare.ts', import.meta.url).href;
let copy = 0;

/** The module's popularity and its row, with `fetch` answered by `answer(url)`. */
async function compareWith(answer) {
  const realFetch = globalThis.fetch;
  const realWarn = console.warn;
  const warnings = [];
  globalThis.fetch = async (url, init) => answer(String(url), init);
  console.warn = (...args) => warnings.push(args.join(' '));
  // AbortSignal.timeout's timer doesn't hold the process open (see tests/stats.test.mjs).
  const hold = setInterval(() => {}, 1000);
  try {
    const mod = await import(`${MODULE}?case=${++copy}`);
    const popularity = await mod.getPopularity();
    const row = await mod.getPopularityRow();
    const all = await mod.getAllRows();
    return { popularity, row, all, rows: mod.rows, warnings };
  } finally {
    clearInterval(hold);
    globalThis.fetch = realFetch;
    console.warn = realWarn;
  }
}

const json = (body, init = {}) =>
  new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' }, ...init });

const week = { start: '2026-12-01', end: '2026-12-07' };
const stars = {
  'opensheetmusicdisplay/opensheetmusicdisplay': 3001,
  'vexflow/vexflow': 3002,
  '0xfe/vexflow': 3003,
  'rism-digital/verovio': 3004,
  'CoderLine/alphaTab': 3005,
  'paulrosen/abcjs': 3006,
};

/** What npm and GitHub answer on a good day. */
function good(url) {
  if (url.includes('api.npmjs.org/downloads/point/last-week/@coderline/alphatab'))
    return json({ downloads: 4004, package: '@coderline/alphatab', ...week });
  if (url.includes('api.npmjs.org/downloads/point/last-week/')) {
    const names = url.split('/last-week/')[1].split(',');
    const counts = { opensheetmusicdisplay: 4001, vexflow: 4002, verovio: 4003, abcjs: 4005 };
    return json(Object.fromEntries(names.map((name) => [name, { downloads: counts[name], package: name, ...week }])));
  }
  const repo = url.match(/api\.github\.com\/repos\/(.+)$/)?.[1];
  if (repo && stars[repo]) return json({ stargazers_count: stars[repo] });
  throw new Error(`unexpected request ${url}`);
}

test('live numbers when npm and GitHub answer', async () => {
  const { popularity, row, warnings } = await compareWith(good);
  assert.deepEqual(warnings, []);
  assert.equal(popularity.window, '2026-12-01 to 2026-12-07');
  assert.match(popularity.asOf, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(row.cells.osmd.text, '4,001 · 3,001');
  assert.equal(row.cells.alphatab.text, '4,004 · 3,005');
  assert.match(row.cells.vexflow.text, /^4,002 · 3,002 \(vexflow\/vexflow; the original 0xfe\/vexflow has 3,003\)$/);
  assert.equal(row.cells.abcjs.source, 'https://api.npmjs.org/downloads/point/2026-12-01:2026-12-07/abcjs');
});

test('the full table puts the downloads row before the maintainers', async () => {
  const { all, rows } = await compareWith(good);
  assert.equal(all.length, rows.length + 1);
  const ids = all.map((r) => r.id);
  assert.equal(ids.indexOf('downloads') + 1, ids.indexOf('maintainer'));
});

test('every static cell has a text and a source', async () => {
  const { rows } = await compareWith(good);
  for (const row of rows) {
    for (const [lib, cell] of Object.entries(row.cells)) {
      assert.ok(cell.text, `${row.id}/${lib} text`);
      assert.match(cell.source ?? '', /^https:\/\//, `${row.id}/${lib} source`);
      if (row.home) assert.ok(cell.short || cell.mark, `${row.id}/${lib} short`);
    }
  }
});

test('stars fall back alone when GitHub limits the rate', async () => {
  const { popularity, row, warnings } = await compareWith((url) =>
    url.includes('api.github.com') ? json({ message: 'API rate limit exceeded' }, { status: 403 }) : good(url)
  );
  assert.equal(popularity.weekly.osmd, 4001, 'downloads still live');
  assert.notEqual(popularity.stars.osmd, 3001);
  assert.ok(popularity.stars.osmd > 0);
  assert.match(row.cells.osmd.text, /^4,001 · [\d,]+$/);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /\[compare\] using fallback stars/);
});

const downloadFallbacks = {
  'npm down (503)': (url) => (url.includes('npmjs') ? new Response('down', { status: 503 }) : good(url)),
  'HTML instead of JSON': (url) => (url.includes('npmjs') ? new Response('<!doctype html><p>Unicorn</p>') : good(url)),
  'a package missing from the bulk answer': (url) =>
    url.includes('/last-week/opensheetmusicdisplay,') ? json({ vexflow: { downloads: 1, ...week } }) : good(url),
  'two different weeks': (url) =>
    url.includes('@coderline') ? json({ downloads: 4004, start: '2026-11-30', end: '2026-12-06' }) : good(url),
  'a timeout': (url, init) =>
    url.includes('npmjs')
      ? new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)))
      : good(url),
};

for (const [name, answer] of Object.entries(downloadFallbacks)) {
  test(`downloads fall back on ${name}`, { timeout: 15000 }, async () => {
    const { popularity, warnings } = await compareWith(answer);
    assert.notEqual(popularity.window, '2026-12-01 to 2026-12-07', 'not the live answer');
    assert.match(popularity.window, /^\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}$/);
    assert.ok(Object.values(popularity.weekly).every((n) => Number.isSafeInteger(n) && n > 0));
    assert.equal(popularity.stars.osmd, 3001, 'stars still live');
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /\[compare\] using fallback downloads/);
  });
}

test('both fall back with no network, and the row still renders', { timeout: 15000 }, async () => {
  const { row, warnings } = await compareWith(() => {
    throw new TypeError('fetch failed');
  });
  assert.equal(warnings.length, 2);
  for (const cell of Object.values(row.cells)) assert.match(cell.text, /^[\d,]+ · [\d,]+/);
});
