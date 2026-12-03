// The language redirect (the kit's worker/language.ts, wired in worker/index.ts), in workerd.
// "A page missing in that language" is every built English page the language lacks (the files on
// disk, src/i18n/pages.mjs, read through src/i18n/locales.ts), so the cases follow the site as pages
// get translated.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startTestWorker, GOOGLEBOT } from './helpers/worker.mjs';
import { builtPages } from '../scripts/site-server.mjs';
import { locales, translatedPaths, defaultLocale, hasPage } from '../src/i18n/locales.ts';

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

/** [what, path, request options, status, Location] */
const cases = [
  ['the first offered browser language', '/', { headers: { 'Accept-Language': 'de-AT,de;q=0.9,en;q=0.8' } }, 302, '/de/'],
  ['English first stays English', '/', { headers: { 'Accept-Language': 'en-US,de;q=0.8' } }, 200],
  ['weights before order', '/', { headers: { 'Accept-Language': 'fr;q=0.4, ja;q=0.9' } }, 302, '/ja/'],
  ['a region tag', '/', { headers: { 'Accept-Language': 'zh-CN,zh;q=0.9' } }, 302, '/zh/'],
  ['Brazilian Portuguese', '/', { headers: { 'Accept-Language': 'pt-BR' } }, 302, '/pt/'],
  ['no language of the site', '/', { headers: { 'Accept-Language': 'ru, uk;q=0.5' } }, 200],
  ['no Accept-Language', '/', {}, 200],
  ['the query stays', '/?ref=newsletter', { headers: { 'Accept-Language': 'de' } }, 302, '/de/?ref=newsletter'],
  ['HEAD as GET', '/', { method: 'HEAD', headers: { 'Accept-Language': 'de' } }, 302, '/de/'],
  ['the cookie wins over the browser', '/', { headers: { Cookie: 'lang=ko', 'Accept-Language': 'de' } }, 302, '/ko/'],
  ['the cookie moves a translated page to English', '/de/', { headers: { Cookie: 'lang=en' } }, 302, '/'],
  ['the cookie moves a translated page to another', '/de/', { headers: { Cookie: 'theme=dark; lang=fr' } }, 302, '/fr/'],
  ['a translated page ignores the browser', '/de/', { headers: { 'Accept-Language': 'en' } }, 200],
  ['a translated page ignores the browser (other)', '/de/', { headers: { 'Accept-Language': 'fr' } }, 200],
  ['an unknown cookie value', '/', { headers: { Cookie: 'lang=xx', 'Accept-Language': 'en' } }, 200],
  ['never a crawler', '/', { ua: GOOGLEBOT, headers: { 'Accept-Language': 'de' } }, 200],
  ['never a link preview', '/', { ua: 'facebookexternalhit/1.1', headers: { Cookie: 'lang=de' } }, 200],
  ['never a click on the site', '/', { headers: { 'Accept-Language': 'de', 'Sec-Fetch-Site': 'same-origin' } }, 200],
  ['a link from elsewhere', '/', { headers: { 'Accept-Language': 'de', 'Sec-Fetch-Site': 'cross-site' } }, 302, '/de/'],
  ['never a file', '/robots.txt', { headers: { Cookie: 'lang=de' } }, 200],
  ['never a POST', '/', { method: 'POST', headers: { Cookie: 'lang=de' }, data: '' }, null],
];

for (const [what, pathname, options, status, location] of cases) {
  test(`language: ${what} (${pathname})`, async () => {
    const res = await site.request(pathname, options);
    if (status === null) {
      assert.notEqual(res.status, 302);
      return;
    }
    assert.equal(res.status, status);
    assert.equal(res.headers.location, location);
    if (status === 302) {
      assert.equal(res.headers['cache-control'], 'private, no-store');
      assert.equal(res.headers.vary, 'Accept-Language, Cookie');
    }
  });
}

test('language: a click on the site, told by the Referer', async () => {
  const res = await site.request('/', { headers: { 'Accept-Language': 'de', Referer: `${site.base}/docs/` } });
  assert.equal(res.status, 200);
});

const others = locales.filter((l) => l !== defaultLocale);
// The English pages of the build, each with the languages that lack it.
const english = builtPages().filter((p) => p !== '/no-such-page/' && !others.some((l) => p.startsWith(`/${l}/`)));
const lacking = english.flatMap((page) => others.filter((l) => !hasPage(page, l)).map((l) => [page, l]));

test('language: never to a page missing in that language', { skip: lacking.length ? false : 'every page is translated' }, async () => {
  // Every English page once, with the first language that lacks it (browser and cookie).
  const seen = new Set();
  for (const [page, l] of lacking) {
    if (seen.has(page)) continue;
    seen.add(page);
    for (const headers of [{ 'Accept-Language': l }, { Cookie: `lang=${l}` }]) {
      const res = await site.request(page, { headers });
      assert.equal(res.status, 200, `${page} with ${JSON.stringify(headers)}: ${res.status} ${res.headers.location ?? ''}`);
    }
  }
});

test('language: every translated page moves to each language that has it', async () => {
  for (const page of translatedPaths.filter((p) => p !== '/404/')) {
    for (const l of others.filter((x) => hasPage(page, x))) {
      const res = await site.request(page, { headers: { Cookie: `lang=${l}` } });
      assert.equal(res.status, 302, `${page} lang=${l}`);
      assert.equal(res.headers.location, `/${l}${page}`);
    }
  }
});

test('language: never off the site', async () => {
  const paths = [
    '/de//example.com/',
    '/de//example.com/de/',
    '/de/\\example.com/',
    '/de/%5Cexample.com/',
    '/de/%2F%2Fexample.com/',
    '/de/%2f%2fexample.com/',
    '//example.com/',
    '/\\example.com/',
    '/de/\\/example.com/',
    '/ja///example.com/',
  ];
  const visitors = [
    {},
    { Cookie: 'lang=en' },
    { Cookie: 'lang=de' },
    { Cookie: 'lang=fr' },
    { 'Accept-Language': 'de' },
    { 'Accept-Language': 'en', Cookie: 'lang=en' },
  ];
  const origin = new URL(site.base).origin;
  let checked = 0;
  for (const p of paths) {
    for (const headers of visitors) {
      const res = await site.request(p, { headers });
      checked++;
      const location = res.headers.location;
      if (!location) continue;
      const where = `${p} with ${JSON.stringify(headers)}: ${res.status} -> ${location}`;
      assert.equal(new URL(location, site.base + '/').origin, origin, where);
      assert.ok(location.startsWith(origin) || (location.startsWith('/') && !location.startsWith('//')), where);
      assert.ok(!location.includes('\\'), where);
      assert.notEqual(res.status, 302, `the language redirect answered ${where}`);
    }
  }
  assert.equal(checked, paths.length * visitors.length);
});
