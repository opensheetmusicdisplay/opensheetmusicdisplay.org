// public/_redirects, rule by rule, in workerd as Cloudflare runs it: every rule answers exactly
// one 301 to its target (no chain, no loop), whatever the visitor's language, and the file is
// what migration/inventory/build-redirects.mjs writes. Cloudflare's limits for static-asset
// redirects are asserted too: 2,000 static and 100 dynamic rules, 2,100 in all, 1,000 characters
// a line. A target on this site must be a page; one that is not built yet is
// reported (test diagnostics) as "waits for <who>" from migration/inventory/waits-for.json.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { promisify } from 'node:util';
import { startTestWorker, at, GOOGLEBOT } from './helpers/worker.mjs';

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

const lines = readFileSync(at('public/_redirects'), 'utf8').split('\n');
const rules = lines
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => line.split(/\s+/));
const isDynamic = ([from]) => /[*:]/.test(from);
const staticRules = rules.filter((r) => !isDynamic(r));
const dynamicRules = rules.filter(isDynamic);
const isMedia = ([from]) => from.startsWith('/wp-content/uploads/');
const waits = JSON.parse(readFileSync(at('migration/inventory/waits-for.json'), 'utf8')).waits.filter((w) => !w.unless || !existsSync(at(w.unless)));
const waitFor = (...values) => waits.find((w) => values.some((v) => (w.match.endsWith('*') ? v.startsWith(w.match.slice(0, -1)) : v === w.match)));
const local = (to) => to.startsWith('/');

/** Runs `fn` over `items`, a few at a time. */
async function each(items, fn, width = 8) {
  const queue = [...items];
  await Promise.all(Array.from({ length: width }, async () => { while (queue.length) await fn(queue.shift()); }));
}

test('_redirects: Cloudflare limits and syntax', () => {
  assert.ok(rules.length >= 100, `${rules.length} rules`);
  assert.ok(staticRules.length <= 2000, `${staticRules.length} static rules, Cloudflare allows 2,000`);
  assert.ok(dynamicRules.length <= 100, `${dynamicRules.length} dynamic rules, Cloudflare allows 100`);
  assert.ok(rules.length <= 2100, `${rules.length} rules, Cloudflare allows 2,100`);
  for (const line of lines) assert.ok(line.length <= 1000, `a line of ${line.length} characters`);
  const sources = new Set();
  for (const [from, to, status, ...rest] of rules) {
    assert.ok(from.startsWith('/') && !rest.length, `${from}: three tokens`);
    assert.equal(status, '301', `${from}: only 301 (permanent), as Search Console needs it`);
    assert.ok(local(to) || to.startsWith('https://'), `${from}: target ${to}`);
    assert.ok(!sources.has(from), `${from} twice`);
    sources.add(from);
  }
  // Dynamic rules last: an earlier splat slows every static rule after it down (wrangler warns).
  const firstDynamic = rules.findIndex(isDynamic);
  assert.ok(rules.slice(firstDynamic).every(isDynamic), 'static rules after a dynamic one');
});

test('_redirects: no chain and no loop', () => {
  const sources = new Map(staticRules.map(([from, to]) => [from, to]));
  for (const [from, to] of rules) {
    if (!local(to)) continue;
    const target = to.split('#')[0].split('?')[0];
    assert.notEqual(target, from, `${from} redirects to itself`);
    assert.ok(!sources.has(target), `chain: ${from} -> ${to} -> ${sources.get(target)}`);
    for (const [pattern] of dynamicRules) {
      const prefix = pattern.replace(/[*:].*$/, '');
      assert.ok(!(pattern.endsWith('*') && target.startsWith(prefix) && target !== prefix.slice(0, -1) + '/' && target.length > prefix.length), `${from} -> ${to} falls into ${pattern}`);
    }
  }
});

test('_redirects: the old pages that moved to a new page of their own', () => {
  const to = new Map(rules.map(([from, target]) => [from, target]));
  assert.equal(to.get('/contact/'), '/custom-development/#contact');
  assert.equal(to.get('/team/'), '/about/#team');
  assert.equal(to.get('/licenses/'), '/about/#licenses');
  assert.equal(to.get('/newsletter/'), '/community/#newsletter');
  assert.equal(to.get('/about-open-sheet-music-display/'), '/about/');
  assert.equal(to.get('/faqs/'), '/docs/faq/');
  assert.equal(to.get('/demos/public-typescript-demo/'), 'https://opensheetmusicdisplay.github.io/demo/');
  assert.equal(to.get('/blog/10-ideas-for-nfts-in-classical-music/'), '/blog/');
  assert.equal(to.get('/blog/nfts-are-boring-nfts-are-revolutionary/'), '/blog/');
  // Kept as they are: the new site builds them at these addresses, so no rule may take them.
  for (const kept of ['/', '/blog/', '/feed/', '/music-xml-audio-player/', '/privacy-policy-kotlin-test-app/', '/github-sponsor-sign-up/', '/demos/', '/demos/jianpu-demo/', '/demos/sponsors-ts-demo/', '/blog/jianpu-mode/'])
    assert.ok(!to.has(kept), `${kept} must keep its address`);
  // The hosted demo builds are files at exactly these addresses: not redirected.
  // Only each build's index.html may have a rule (one 301 to its folder instead of the asset layer's 307).
  for (const [from, target] of rules)
    if (/^\/wp-content\/uploads\/sites\/2\/(ts-gh-sponsors-demo|ts-jianpu-demo|osmd-braille-demo)(\/|$)/.test(from))
      assert.ok(from.endsWith('/index.html') && target === from.replace('index.html', ''), `${from} would hide a hosted demo build`);
  // Nothing that scans a WordPress install gets a redirect to the home page.
  for (const [from] of rules) assert.ok(!/\.php|wp-admin|wp-json/.test(from), `${from}: the Worker answers 410`);
});

test('_redirects: the launch-day 404 watch (2026-12-03)', async () => {
  const to = new Map(rules.map(([from, target]) => [from, target]));
  // Every dated permalink also without its trailing slash.
  const dated = rules.filter(([from]) => /^\/20\d\d\/\d\d\/\d\d\/[^/]+\/$/.test(from));
  assert.ok(dated.length >= 41, `${dated.length} dated rules`);
  for (const [from, target] of dated) assert.equal(to.get(from.slice(0, -1)), target, `${from} without its slash`);
  assert.equal(to.get('/2016/04/14/reasons-javascript-engine-musicxml-vexflow'), '/blog/reasons-javascript-engine-musicxml-vexflow/');
  assert.equal(to.get('/2016/09/19/hello-world-openmusicdisplay-musicxml.html'), '/blog/hello-world-opensheetmusicdisplay-musicxml/');
  assert.equal(to.get('/cookie-policy'), '/privacy-policy/');
  assert.equal(to.get('/cookie-policy/'), '/privacy-policy/');
  // The splats: the class pages path for path, and the search pagination (not /blog/page/*, which has its own rule).
  const classdoc = await site.request('/classdoc/classes/OpenSheetMusicDisplay.html');
  assert.equal(classdoc.status, 301);
  assert.equal(classdoc.headers.location, 'https://opensheetmusicdisplay.github.io/classdoc/classes/OpenSheetMusicDisplay.html');
  assert.equal((await site.request('/classdoc/')).headers.location, 'https://opensheetmusicdisplay.github.io/classdoc/');
  assert.equal((await site.request('/classdoc')).headers.location, 'https://opensheetmusicdisplay.github.io/classdoc/');
  for (const address of ['/page/5/', '/page/4/?s=osmd']) {
    const res = await site.request(address);
    assert.equal(res.status, 301, address);
    assert.equal(res.headers.location, address.includes('?') ? '/blog/?s=osmd' : '/blog/');
  }
  assert.equal((await site.request('/blog/page/2/')).headers.location, '/blog/');
});

test('_redirects: is what build-redirects.mjs writes', async () => {
  await promisify(execFile)(process.execPath, [at('migration/inventory/build-redirects.mjs'), '--check'], { cwd: at('.') }).catch((e) => assert.fail(`${e.stderr || e.message}`));
});

// Every static rule: one 301 to exactly its target. The media rules (hundreds) are asked once; the
// rest also with a language header and with the language cookie, which must not change the answer.
const variants = [{}, { 'Accept-Language': 'de' }, { Cookie: 'lang=ja' }];
test('_redirects: every static rule answers one 301 to its target', async () => {
  const failures = [];
  await each(staticRules, async ([from, to]) => {
    for (const headers of isMedia([from]) ? [{}] : variants) {
      const res = await site.request(from, { headers });
      if (res.status !== 301 || res.headers.location !== to) failures.push(`${from} ${JSON.stringify(headers)}: ${res.status} ${res.headers.location ?? ''}, want 301 ${to}`);
    }
  });
  assert.deepEqual(failures, []);
});

test('_redirects: media rules answer the same with a language cookie (a sample)', async () => {
  for (const [from, to] of staticRules.filter(isMedia).filter((_, i) => i % 97 === 0)) {
    for (const headers of variants.slice(1)) {
      const res = await site.request(from, { headers });
      assert.equal(res.status, 301, from);
      assert.equal(res.headers.location, to, from);
    }
  }
});

test('_redirects: every dynamic rule answers one 301 for a made-up address', async () => {
  for (const [from, to] of dynamicRules) {
    const sample = from.replace('*', 'sample/path/').replace(/:(\w+)/g, 'sample');
    const want = to.replace(':splat', 'sample/path/').replace(/:(\w+)/g, 'sample');
    for (const headers of variants) {
      const res = await site.request(sample, { headers });
      assert.equal(res.status, 301, `${sample} ${JSON.stringify(headers)}`);
      assert.equal(res.headers.location, want, sample);
    }
  }
});

test('_redirects: a query string is passed on, the fragment stays last', async () => {
  const res = await site.request('/contact/?ref=readme');
  assert.equal(res.status, 301);
  assert.equal(res.headers.location, '/custom-development/?ref=readme#contact');
});

test('_redirects: every target on this site is a page', async (t) => {
  const targets = [...new Set(rules.map(([, to]) => to).filter(local).map((to) => to.split('#')[0].split('?')[0]))];
  const failures = [];
  const waiting = [];
  await each(targets, async (target) => {
    const res = await site.request(target, { ua: GOOGLEBOT });
    if (res.status === 200) return;
    const w = waitFor(target);
    if (w) waiting.push(`${target} waits for ${w.who}`);
    else failures.push(`${target} answers ${res.status}${res.headers.location ? ` -> ${res.headers.location}` : ''}`);
  });
  for (const line of waiting.sort()) t.diagnostic(line);
  assert.deepEqual(failures, []);
});

test('_redirects: a demo build\'s index.html is one 301 to its folder, query kept, and the folder is the build', async () => {
  for (const [dir, query] of [['ts-gh-sponsors-demo', '?zoom=2'], ['ts-jianpu-demo', '?zoom=0.7'], ['osmd-braille-demo', '?braille=1']]) {
    const base = `/wp-content/uploads/sites/2/${dir}/`;
    const res = await site.request(`${base}index.html${query}`);
    assert.equal(res.status, 301, dir);
    assert.equal(res.headers.location, `${base}${query}`);
    assert.equal((await site.request(`${base}${query}`)).status, 200, `${base} is the build`);
  }
});
