// The sponsor wall and count (src/data/sponsors.ts) are read from GitHub Sponsors at build time.
// Whatever GitHub answers, or fails to answer, getSponsors() resolves: GitHub's numbers when the
// token is set and the answer makes sense, else the committed snapshot, with a line in the log.
// A private sponsorship never reaches the wall; a logo that fails leaves only its sponsor off.
// The token goes only to api.github.com and never into the log. Offline: fetch is mocked, the
// timeout is shortened, and each case imports a fresh copy of the module with the per-build
// cache (on globalThis) cleared.
// The public sponsors' names: every public sponsorship at any tier, linked to the GitHub profile,
// never a private one; the refresh script writes them into the snapshot (run here on a mocked
// answer, into a temporary file), and the sponsor page lists them below the wall, or shows no
// section while there are none.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { at, assertFreshBuild } from './helpers/worker.mjs';

const MODULE = new URL('../src/data/sponsors.ts', import.meta.url).href;
const CACHE = Symbol.for('opensheetmusicdisplay.org/sponsors');
const SNAPSHOT = JSON.parse(readFileSync(new URL('../src/data/sponsors-snapshot.json', import.meta.url), 'utf8'));
const TOKEN = 'test-token-not-a-real-one';
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46]);
let copy = 0;

/**
 * getSponsors() with `fetch` answered by `answer(url, init)`; `token: null` leaves it unset.
 * `keepCache` imports another copy of the module without clearing the per-build answer, as a
 * second chunk of the same build would.
 */
async function sponsorsWith(answer, { token = TOKEN, keepCache = false, hidden } = {}) {
  const realFetch = globalThis.fetch;
  const realWarn = console.warn;
  const realLog = console.log;
  const realToken = process.env.GITHUB_SPONSORS_TOKEN;
  const warnings = [];
  const requests = [];
  globalThis.fetch = async (url, init = {}) => {
    requests.push({ url: String(url), init });
    return answer(String(url), init);
  };
  console.warn = (...args) => warnings.push(args.join(' '));
  console.log = () => {};
  if (token === null) delete process.env.GITHUB_SPONSORS_TOKEN;
  else process.env.GITHUB_SPONSORS_TOKEN = token;
  if (!keepCache) delete globalThis[CACHE];
  // AbortSignal.timeout's timer doesn't hold the process open: on Node 22 the runner would end
  // the file while a mocked request still waits for its abort (as in tests/stats.test.mjs).
  const hold = setInterval(() => {}, 1000);
  try {
    const mod = await import(`${MODULE}?case=${++copy}`);
    mod.limits.timeoutMs = 50;
    if (hidden !== undefined) mod.hiding.logins = hidden;
    return { sponsors: await mod.getSponsors(), count: await mod.getSponsorCount(), warnings, requests, mod };
  } finally {
    clearInterval(hold);
    globalThis.fetch = realFetch;
    console.warn = realWarn;
    console.log = realLog;
    if (realToken === undefined) delete process.env.GITHUB_SPONSORS_TOKEN;
    else process.env.GITHUB_SPONSORS_TOKEN = realToken;
  }
}

const json = (body, init = {}) => new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' }, ...init });
const avatarOf = (login) => `https://avatars.githubusercontent.com/u/${login}?s=256&v=4`;
const node = (price, who, { isOneTime = false, privacyLevel = 'PUBLIC' } = {}) => ({
  privacyLevel,
  tier: { monthlyPriceInDollars: price, isOneTime },
  sponsorEntity: who,
});
const org = (login, extra = {}) => ({
  __typename: 'Organization',
  login,
  name: null,
  url: `https://github.com/${login}`,
  websiteUrl: null,
  avatarUrl: avatarOf(login),
  ...extra,
});

/** One page of GitHub's answer. */
const page = (nodes, { count = 40, next = null } = {}) => ({
  data: {
    organization: {
      current: { totalCount: count },
      public: { pageInfo: { hasNextPage: next !== null, endCursor: next }, nodes },
    },
  },
});

const goodNodes = [
  node(14, org('small-user', { __typename: 'User', name: 'Small User' })), // below $99: no logo
  node(99, org('acme', { name: 'Acme Music', websiteUrl: 'acme.example' })), // logo, website without scheme
  node(499, org('zeta-scores', { name: 'Zeta Scores' })), // large, no website: the profile
  node(990, org('big-one', { name: 'Big One', websiteUrl: 'https://big.example/' })), // large
  node(600, org('once-only', { name: 'Once Only' }), { isOneTime: true }), // one-time: no logo
  node(99, null), // a deleted account
  node(150, org('bad-link', { name: 'Bad Link', websiteUrl: 'javascript:alert(1)' })), // logo, profile link
  // Private, though asked with includePrivate: false: never on the wall, logo never fetched.
  node(1990, org('secret-co', { name: 'Secret Co', websiteUrl: 'https://secret.example/' }), { privacyLevel: 'PRIVATE' }),
];

/** Avatars answer per login; `avatars` overrides some. */
const answering =
  ({ nodes = goodNodes, avatars = {} } = {}) =>
  (url, init) => {
    if (url === 'https://api.github.com/graphql') return json(page(nodes));
    if (url.startsWith('https://avatars.githubusercontent.com/u/')) {
      const login = new URL(url).pathname.slice(3);
      return avatars[login]?.(init) ?? new Response(PNG, { headers: { 'content-type': 'image/png' } });
    }
    throw new Error(`unexpected request ${url} ${init?.method ?? ''}`);
  };
const good = answering();

test('sponsors: without a token the build uses the snapshot and says so', async () => {
  const { sponsors, count, warnings, requests } = await sponsorsWith(good, { token: null });
  assert.equal(sponsors.source, 'snapshot');
  assert.equal(sponsors.asOf, SNAPSHOT.asOf);
  assert.equal(sponsors.count, SNAPSHOT.count);
  assert.equal(count, SNAPSHOT.count);
  assert.equal(sponsors.wall.length, SNAPSHOT.wall.length);
  assert.deepEqual(requests, [], 'nothing asked');
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /^\[sponsors\] GITHUB_SPONSORS_TOKEN not set: using the snapshot from \d{4}-\d{2}-\d{2}$/);
});

test('sponsors: a blank token counts as none', async () => {
  const { sponsors, requests } = await sponsorsWith(good, { token: '   ' });
  assert.equal(sponsors.source, 'snapshot');
  assert.deepEqual(requests, []);
});

test('sponsors: with a token, the wall keeps the promises of the tiers, and no private sponsor is on it', async () => {
  const { sponsors, count, warnings, requests } = await sponsorsWith(good);
  assert.equal(sponsors.source, 'github');
  assert.equal(count, 40, "the count is GitHub's, private sponsors included");
  assert.match(sponsors.asOf, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(
    sponsors.wall.map((s) => [s.login, s.size, s.name, s.url]),
    [
      // Large first, then by name: the order says nothing about amounts.
      ['big-one', 'large', 'Big One', 'https://big.example/'],
      ['zeta-scores', 'large', 'Zeta Scores', 'https://github.com/zeta-scores'],
      ['acme', 'logo', 'Acme Music', 'https://acme.example/'],
      ['bad-link', 'logo', 'Bad Link', 'https://github.com/bad-link'],
    ],
  );
  for (const s of sponsors.wall) {
    assert.deepEqual(Object.keys(s).sort(), ['login', 'logo', 'name', 'size', 'url']);
    assert.deepEqual(s.logo, { file: `${s.login}.png`, type: 'image/png', data: Buffer.from(PNG).toString('base64') });
  }
  assert.ok(!JSON.stringify(sponsors).includes('secret'), 'nothing of the private sponsor anywhere in the answer');
  assert.deepEqual(warnings, []);

  const [graphql, ...avatars] = requests;
  assert.equal(graphql.url, 'https://api.github.com/graphql');
  assert.equal(graphql.init.method, 'POST');
  assert.equal(graphql.init.headers.Authorization, `bearer ${TOKEN}`);
  const { query, variables } = JSON.parse(graphql.init.body);
  assert.deepEqual(variables, { after: null });
  assert.match(query, /public: sponsorshipsAsMaintainer\([^)]*activeOnly: true, includePrivate: false\)/);
  assert.match(query, /nodes \{\s*privacyLevel/, 'each sponsorship says whether it is public');
  assert.match(query, /current: sponsorshipsAsMaintainer\([^)]*includePrivate: true\)/);
  assert.deepEqual(avatars.map((a) => new URL(a.url).pathname).sort(), ['/u/acme', '/u/bad-link', '/u/big-one', '/u/zeta-scores']);
  for (const a of avatars) assert.equal(a.init.headers.Authorization, undefined, 'the token goes to api.github.com only');
});

test('sponsors: with a token, every public sponsor is named, at any tier, linked to the GitHub profile', async () => {
  const { sponsors } = await sponsorsWith(good);
  assert.deepEqual(sponsors.names, [
    // By name; one-time and sub-$99 sponsorships too; no deleted account, no private sponsor.
    { login: 'acme', name: 'Acme Music', url: 'https://github.com/acme' },
    { login: 'bad-link', name: 'Bad Link', url: 'https://github.com/bad-link' },
    { login: 'big-one', name: 'Big One', url: 'https://github.com/big-one' },
    { login: 'once-only', name: 'Once Only', url: 'https://github.com/once-only' },
    { login: 'small-user', name: 'Small User', url: 'https://github.com/small-user' },
    { login: 'zeta-scores', name: 'Zeta Scores', url: 'https://github.com/zeta-scores' },
  ]);
});

test('sponsors: a sponsor without a display name is named by login, and each sponsor once', async () => {
  const pages = [
    page([node(5, org('no-name')), node(14, org('twice', { name: '  Twice  ' }))], { count: 3, next: 'CURSOR1' }),
    page([node(29, org('twice', { name: 'Twice' })), node(14, org('Alpha', { name: '   ' }))], { count: 3 }),
  ];
  let asked = 0;
  const { sponsors } = await sponsorsWith((url, init) => (url === 'https://api.github.com/graphql' ? json(pages[asked++]) : good(url, init)));
  assert.equal(sponsors.source, 'github');
  assert.deepEqual(
    sponsors.names.map((n) => [n.login, n.name]),
    [
      ['Alpha', 'Alpha'],
      ['no-name', 'no-name'],
      ['twice', 'Twice'],
    ],
  );
});

test('sponsors: every page of sponsorships is read', async () => {
  const pages = [
    page([node(99, org('first-page'))], { count: 120, next: 'CURSOR1' }),
    page([node(499, org('second-page'))], { count: 120 }),
  ];
  const seen = [];
  const { sponsors } = await sponsorsWith((url, init) => {
    if (url === 'https://api.github.com/graphql') {
      seen.push(JSON.parse(init.body).variables.after);
      return json(pages[seen.length - 1]);
    }
    return good(url, init);
  });
  assert.deepEqual(seen, [null, 'CURSOR1']);
  assert.deepEqual(sponsors.wall.map((s) => s.login), ['second-page', 'first-page']);
  assert.equal(sponsors.count, 120);
});

test('sponsors: one answer per build, also for a second copy of the module', async () => {
  const first = await sponsorsWith(good);
  let asked = 0;
  const second = await sponsorsWith(
    (url, init) => {
      asked++;
      return answering({ nodes: [node(99, org('another-answer'))] })(url, init);
    },
    { keepCache: true },
  );
  assert.equal(asked, 0, 'the second copy asked nobody');
  assert.equal(second.sponsors, first.sponsors, 'the very same answer');
});

// A logo that fails leaves that one sponsor off the wall, with a warning; the rest stays live.
const tooBig = new Uint8Array(1_000_001);
tooBig.set(PNG);
for (const [name, avatar] of [
  ['is missing (404)', () => new Response('nope', { status: 404 })],
  ['is SVG', () => new Response('<svg onload=alert(1)>', { headers: { 'content-type': 'image/svg+xml' } })],
  ['is over the size limit', () => new Response(tooBig, { headers: { 'content-type': 'image/png' } })],
  ['says PNG but is a JPEG', () => new Response(JPEG, { headers: { 'content-type': 'image/png' } })],
  ['says PNG but is HTML', () => new Response('<!doctype html><p>hi', { headers: { 'content-type': 'image/png' } })],
  ['times out', (init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)))],
]) {
  test(`sponsors: a logo that ${name} leaves only that sponsor off the wall`, { timeout: 5000 }, async () => {
    const { sponsors, warnings } = await sponsorsWith(answering({ avatars: { acme: avatar } }));
    assert.equal(sponsors.source, 'github');
    assert.equal(sponsors.count, 40);
    assert.deepEqual(sponsors.wall.map((s) => s.login), ['big-one', 'zeta-scores', 'bad-link']);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /^\[sponsors\] left off the wall, no logo: /);
    if (name !== 'times out') assert.match(warnings[0], /avatar of acme: /);
  });
}

const onGraphql = (answer) => (url, init) => (url === 'https://api.github.com/graphql' ? answer(url, init) : good(url, init));
const fallbackCases = {
  'a bad token (401)': onGraphql(() => json({ message: 'Bad credentials' }, { status: 401 })),
  'a rate limit (403)': onGraphql(() => json({ message: 'API rate limit exceeded' }, { status: 403 })),
  'no network': () => {
    throw new TypeError('fetch failed');
  },
  'a timeout': onGraphql((_url, init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)))),
  'a token without read:user (privacyLevel unreadable)': onGraphql(() =>
    json({ errors: [{ type: 'INSUFFICIENT_SCOPES', message: "The 'privacyLevel' field requires one of the following scopes: ['read:user']" }] }),
  ),
  'a sponsorship without a privacy level': onGraphql(() => json(page([{ ...node(99, org('acme')), privacyLevel: undefined }]))),
  'a privacy level GitHub never sends': onGraphql(() => json(page([node(99, org('acme'), { privacyLevel: 'SECRETISH' })]))),
  'HTML instead of JSON': onGraphql(() => new Response('<!doctype html><p>Unicorn</p>', { status: 200 })),
  'no organization': onGraphql(() => json({ data: { organization: null } })),
  'no count': onGraphql(() => json({ data: { organization: { public: page(goodNodes).data.organization.public } } })),
  'a count that is no number': onGraphql(() => json(page(goodNodes, { count: '40' }))),
  'more logos than sponsors': onGraphql(() => json(page(goodNodes, { count: 2 }))),
  'more pages than the build reads': onGraphql(() => json(page([node(14, org('acme'))], { next: 'MORE' }))),
  'another page without a cursor': onGraphql(() =>
    json({ data: { organization: { current: { totalCount: 40 }, public: { pageInfo: { hasNextPage: true, endCursor: null }, nodes: [] } } } }),
  ),
  'a sponsorship without a tier': onGraphql(() => json(page([{ privacyLevel: 'PUBLIC', tier: null, sponsorEntity: org('acme') }]))),
  'a login GitHub would not allow': onGraphql(() => json(page([node(99, org('acme', { login: '../../etc' }))]))),
  'an avatar on another host': onGraphql(() => json(page([node(99, org('acme', { avatarUrl: 'https://tracker.example/a.png' }))]))),
};

for (const [name, answer] of Object.entries(fallbackCases)) {
  test(`sponsors: the snapshot on ${name}`, { timeout: 5000 }, async () => {
    const { sponsors, warnings, requests } = await sponsorsWith(answer);
    assert.equal(sponsors.source, 'snapshot');
    assert.equal(sponsors.count, SNAPSHOT.count);
    assert.equal(sponsors.asOf, SNAPSHOT.asOf);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /^\[sponsors\] using the snapshot from \d{4}-\d{2}-\d{2}: /);
    assert.ok(!warnings[0].includes(TOKEN), 'the token is never logged');
    if (name === 'more pages than the build reads') assert.equal(requests.length, 10, 'stops at ten pages');
  });
}

/** What every snapshot must hold, and nothing more: what the wall and the names show. */
function assertSnapshotShape(snapshot) {
  assert.deepEqual(Object.keys(snapshot).sort(), ['asOf', 'count', 'names', 'wall']);
  assert.match(snapshot.asOf, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Number.isSafeInteger(snapshot.count) && snapshot.count >= snapshot.wall.length);
  assert.ok(snapshot.count >= snapshot.names.length);
  for (const s of snapshot.wall) {
    assert.deepEqual(Object.keys(s).sort(), ['login', 'logo', 'name', 'size', 'url']);
    assert.deepEqual(Object.keys(s.logo).sort(), ['data', 'file', 'type']);
    assert.ok(['large', 'logo'].includes(s.size));
  }
  for (const n of snapshot.names) {
    assert.deepEqual(Object.keys(n).sort(), ['login', 'name', 'url']);
    assert.equal(n.url, `https://github.com/${n.login}`);
  }
}

const entry = (login, extra = {}) => ({
  login,
  name: login.toUpperCase(),
  url: `https://${login}.example/`,
  size: 'logo',
  logo: { file: `${login}.png`, type: 'image/png', data: Buffer.from(PNG).toString('base64') },
  ...extra,
});
const named = (login, name = login.toUpperCase()) => ({ login, name, url: `https://github.com/${login}` });
const madeUp = {
  asOf: '2026-11-21',
  count: 3,
  names: [named('beta'), named('acme')],
  wall: [entry('acme', { size: 'large' }), entry('beta')],
};

test('sponsors: the committed snapshot and a made-up one have the shape, and the module takes both', async () => {
  const { mod } = await sponsorsWith(good, { token: null });
  assertSnapshotShape(SNAPSHOT);
  assert.doesNotThrow(() => mod.readSnapshot(SNAPSHOT));
  assertSnapshotShape(madeUp);
  const read = mod.readSnapshot(madeUp);
  assert.deepEqual(read.wall.map((s) => s.login), ['acme', 'beta']);
  assert.deepEqual(read.names.map((n) => n.login), ['acme', 'beta'], 'sorted by name');
  assert.equal(read.count, 3);
});

test('sponsors: a snapshot with more or odd fields is refused', async () => {
  const { mod } = await sponsorsWith(good, { token: null });
  const one = entry('acme');
  const name = named('acme');
  const base = { asOf: '2026-11-21', count: 1, names: [] };
  for (const odd of [
    null,
    { ...madeUp, private: [] },
    { asOf: '2026-11-21', count: 1, wall: [] }, // no names: a snapshot from before the names
    { ...base, asOf: 'today', wall: [] },
    { ...base, count: -1, wall: [] },
    { ...base, count: 0, wall: [one] },
    { ...base, wall: [{ ...one, amount: 99 }] },
    { ...base, wall: [{ ...one, logo: { ...one.logo, avatarUrl: 'https://x' } }] },
    { ...base, wall: [{ ...one, url: 'javascript:alert(1)' }] },
    { ...base, wall: [{ ...one, size: 'huge' }] },
    { ...base, wall: [{ ...one, logo: { ...one.logo, type: 'image/svg+xml' } }] },
    { ...base, wall: [{ ...one, logo: { ...one.logo, file: '../index.html' } }] },
    { ...base, wall: [], names: null },
    { ...base, count: 0, wall: [], names: [name] }, // more names than sponsors
    { ...base, wall: [], names: [{ ...name, amount: 14 }] },
    { ...base, wall: [], names: [{ ...name, private: true }] },
    { ...base, wall: [], names: [{ ...name, url: 'https://acme.example/' }] }, // a name links the profile only
    { ...base, wall: [], names: [{ ...name, url: 'javascript:alert(1)' }] },
    { ...base, wall: [], names: [{ ...name, login: '../../etc', url: 'https://github.com/../../etc' }] },
    { ...base, wall: [], names: [{ ...name, name: '  ' }] },
  ]) {
    assert.throws(() => mod.readSnapshot(odd), undefined, JSON.stringify(odd));
  }
});

// The refresh script on a mocked answer, as `gh api graphql … | node src/data/sponsors-refresh.mjs`
// pipes it, written into a temporary file instead of the committed snapshot. The avatars are
// answered by a fetch mock loaded before the script (`--import`), so nothing leaves this machine.
const FETCH_MOCK = `data:text/javascript,${encodeURIComponent(`
  const png = new Uint8Array([${[...PNG].join(',')}]);
  globalThis.fetch = async (url) => {
    if (!String(url).startsWith('https://avatars.githubusercontent.com/u/')) throw new Error('unexpected request ' + url);
    return new Response(png, { headers: { 'content-type': 'image/png' } });
  };
`)}`;

async function refreshWith(answer) {
  const dir = mkdtempSync(path.join(tmpdir(), 'osmd-org-sponsors-'));
  const out = path.join(dir, 'snapshot.json');
  try {
    const run = promisify(execFile)(process.execPath, ['--import', FETCH_MOCK, at('src/data/sponsors-refresh.mjs'), `--out=${out}`], {
      cwd: at('.'),
      env: { ...process.env, GITHUB_SPONSORS_TOKEN: '' },
    });
    run.child.stdin.end(JSON.stringify(answer));
    const { stdout } = await run;
    return { snapshot: JSON.parse(readFileSync(out, 'utf8')), stdout };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('sponsors refresh: the snapshot it writes has the shape, the wall and the public names, nothing private', async () => {
  const committed = readFileSync(at('src/data/sponsors-snapshot.json'), 'utf8');
  const { snapshot, stdout } = await refreshWith(page(goodNodes));
  assert.equal(readFileSync(at('src/data/sponsors-snapshot.json'), 'utf8'), committed, 'the committed snapshot is untouched');
  assertSnapshotShape(snapshot);
  assert.deepEqual(Object.keys(snapshot), ['asOf', 'count', 'names', 'wall'], 'a stable key order');
  assert.equal(snapshot.count, 40);
  assert.deepEqual(snapshot.wall.map((s) => s.login), ['big-one', 'zeta-scores', 'acme', 'bad-link']);
  assert.deepEqual(snapshot.names.map((n) => n.login), ['acme', 'bad-link', 'big-one', 'once-only', 'small-user', 'zeta-scores']);
  assert.deepEqual(snapshot.names[0], { login: 'acme', name: 'Acme Music', url: 'https://github.com/acme' });
  assert.ok(!JSON.stringify(snapshot).includes('secret'), 'nothing of the private sponsor in the snapshot');
  assert.match(stdout, /40 current sponsors, 4 on the wall, 6 named, as of \d{4}-\d{2}-\d{2}/);

  const { mod } = await sponsorsWith(good, { token: null });
  assert.deepEqual(mod.readSnapshot(snapshot).names, snapshot.names, 'the build takes what the script wrote');
});

test('sponsors refresh: the same answer in another order gives the same snapshot', async () => {
  const [a, b] = await Promise.all([refreshWith(page(goodNodes)), refreshWith(page([...goodNodes].reverse()))]);
  assert.deepEqual(a.snapshot, b.snapshot);
});

// The list on the page: the component with made-up names (Astro's container API on the site's own
// Vite config), and the built sponsor pages, whose committed snapshot has no names yet.
async function renderNames(props) {
  const astro = (p) => import(pathToFileURL(at(`node_modules/astro/dist/${p}`)).href);
  const [{ experimental_AstroContainer }, { getViteConfig }, { createServer }] = await Promise.all([
    astro('container/index.js'),
    astro('config/index.js'),
    import(pathToFileURL(at('node_modules/vite/dist/node/index.js')).href),
  ]);
  const config = await getViteConfig(
    { server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'silent' },
    { logLevel: 'silent' },
  )({ mode: 'test', command: 'serve' });
  const server = await createServer({ ...config, root: at('.') });
  try {
    const { default: SponsorNames } = await server.ssrLoadModule('/src/components/SponsorNames.astro');
    const container = await experimental_AstroContainer.create();
    return await Promise.all(props.map((p) => container.renderToString(SponsorNames, { props: p })));
  } finally {
    await server.close();
  }
}

test('sponsor page: the names as a plain list linked to GitHub profiles, and no section without names', { timeout: 60000 }, async () => {
  const strings = { heading: 'Public sponsors', intro: 'Everyone who sponsors OSMD publicly on GitHub.' };
  const [html, empty] = await renderNames([
    { ...strings, names: [named('acme', 'Acme Music'), named('evil', '<img src=x onerror=alert(1)>')] },
    { ...strings, names: [] },
  ]);
  assert.match(html, /<h3 id="public-sponsors"[^>]*>Public sponsors<\/h3>/);
  assert.match(html, /<p[^>]*>Everyone who sponsors OSMD publicly on GitHub\.<\/p>/);
  assert.match(html, /<ul[^>]*aria-labelledby="public-sponsors"/);
  const links = [...html.matchAll(/<li[^>]*><a href="([^"]+)" rel="([^"]+)">([^<]*)<\/a><\/li>/g)].map((m) => m.slice(1));
  assert.deepEqual(links, [
    ['https://github.com/acme', 'nofollow noopener', 'Acme Music'],
    ['https://github.com/evil', 'nofollow noopener', '&lt;img src=x onerror=alert(1)&gt;'],
  ]);
  assert.equal(empty.trim(), '', 'without names: no heading, no list');
});

test('sponsor page: the built pages show no names section while the snapshot has no names', () => {
  assertFreshBuild();
  const SNAPSHOT_NOW = JSON.parse(readFileSync(at('src/data/sponsors-snapshot.json'), 'utf8'));
  for (const lang of ['', 'de/', 'es/', 'fr/', 'it/', 'ja/', 'ko/', 'pl/', 'pt/', 'zh/']) {
    const file = at(`dist/${lang}sponsor/index.html`);
    assert.ok(existsSync(file), `${file} exists`);
    const html = readFileSync(file, 'utf8');
    assert.match(html, /aria-labelledby="sponsors"/, `${lang || 'en/'}: the sponsors section is there`);
    if (SNAPSHOT_NOW.names.length === 0) assert.doesNotMatch(html, /data-sponsor-names|id="public-sponsors"/, `${lang || 'en/'}: no names section`);
    else assert.match(html, /data-sponsor-names/, `${lang || 'en/'}: the names section`);
  }
});

// A public sponsor who asked to be left off the page: their login in src/data/sponsors-hidden.json.
test('sponsors: the committed list of hidden sponsors holds only valid logins', async () => {
  const list = JSON.parse(readFileSync(at('src/data/sponsors-hidden.json'), 'utf8'));
  assert.ok(Array.isArray(list));
  const { mod } = await sponsorsWith(good, { token: null });
  assert.doesNotThrow(() => mod.readHidden(list));
});

test('sponsors: a hidden sponsor is neither named nor on the wall, from GitHub, and still counts', async () => {
  const { sponsors, requests } = await sponsorsWith(good, { hidden: ['ACME', 'small-user'] });
  assert.equal(sponsors.source, 'github');
  assert.equal(sponsors.count, 40, 'the count stays GitHub\'s');
  assert.deepEqual(sponsors.wall.map((s) => s.login), ['big-one', 'zeta-scores', 'bad-link']);
  assert.deepEqual(sponsors.names.map((n) => n.login), ['bad-link', 'big-one', 'once-only', 'zeta-scores']);
  assert.ok(!JSON.stringify(sponsors).includes('acme'), 'nothing of a hidden sponsor in the answer');
  assert.ok(!requests.some((r) => r.url.includes('/u/acme')), 'not even the logo is fetched');
});

test('sponsors: a hidden sponsor is neither named nor on the wall, from the snapshot', async () => {
  const { mod } = await sponsorsWith(good, { token: null });
  const read = mod.readSnapshot(madeUp, mod.readHidden(['Acme']));
  assert.deepEqual(read.wall.map((s) => s.login), ['beta']);
  assert.deepEqual(read.names.map((n) => n.login), ['beta']);
  assert.equal(read.count, 3);
});

test('sponsors refresh: a hidden sponsor stays out of the snapshot it writes', async () => {
  // The script reads the committed list; here it is checked through the same function it calls.
  const { mod } = await sponsorsWith(good, { token: null });
  const read = mod.readSponsorsPage(page(goodNodes), mod.readHidden(['big-one']));
  assert.ok(!read.entries.some((e) => e.login === 'big-one'));
  assert.ok(!read.names.some((n) => n.login === 'big-one'));
  assert.equal(read.count, 40);
});

test('sponsors: a list of hidden sponsors with anything but valid logins fails the build, naming the entry', async () => {
  for (const [list, message] of [
    [['acme', '../../etc'], /^sponsors-hidden\.json: "\.\.\/\.\.\/etc" is not a GitHub login$/],
    [['acme', 42], /^sponsors-hidden\.json: 42 is not a GitHub login$/],
    [['-acme'], /^sponsors-hidden\.json: "-acme" is not a GitHub login$/],
    [{ acme: true }, /^sponsors-hidden\.json: not a list of GitHub logins$/],
  ]) {
    for (const token of [TOKEN, null]) {
      await assert.rejects(sponsorsWith(good, { token, hidden: list }), { message }, `${JSON.stringify(list)}, token ${token ? 'set' : 'unset'}`);
    }
  }
});
