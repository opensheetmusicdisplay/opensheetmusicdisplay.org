// The translated routes in every language that has them: the built pages, their alternates, the
// sitemap, the links that stay in the visitor's language, the English-only pages that stay English,
// the contact form's way back and on, and the language redirect. Which language has which page
// comes from the files on disk (src/i18n/pages.mjs, read through src/i18n/locales.ts), so the cases
// follow the site as each language adds pages.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { startTestWorker, TURNSTILE, POSTMARK } from './helpers/worker.mjs';
import { locales, translatedPaths, defaultLocale, localizePath, isEnglishOnly, languagesOf, hasPage } from '../src/i18n/locales.ts';
import { translatablePages } from '../src/i18n/pages.mjs';

const others = locales.filter((l) => l !== defaultLocale);
/** The translated pages but the home page and the missing-page answer (no address of its own). */
const pages = translatedPaths.filter((p) => p !== '/' && p !== '/404/');
const dist = new URL('../dist/', import.meta.url);
const html = (path) => readFileSync(new URL(`.${path}index.html`, dist), 'utf8');
const SECRETS = { TURNSTILE_SECRET_KEY: TURNSTILE.PASS, POSTMARK_SERVER_TOKEN: POSTMARK.TOKEN };

let site;
before(async () => (site = await startTestWorker({ secrets: SECRETS, d1: true })));
after(() => site?.dispose());

test('routes: the pages of the first wave are in all ten languages', () => {
  for (const p of ['/', '/sponsor/', '/custom-development/', '/custom-development/sent/', '/community/', '/showcase/', '/newsletter/confirmed/']) {
    assert.deepEqual(languagesOf(p), [...locales], p);
  }
});

test('routes: a page is built in exactly the languages that have its files', () => {
  for (const { path: page } of translatablePages().filter((p) => p.path !== '/404/')) {
    for (const l of others) {
      const built = existsSync(new URL(`./${l}${page}index.html`, dist));
      assert.equal(built, hasPage(page, l), `/${l}${page} ${hasPage(page, l) ? 'is missing' : 'is built without its files'}`);
    }
  }
});

/** Translated pages that stay out of the sitemap: the thank-you pages and the newsletter's confirmed page. */
const unlisted = (p) => p.endsWith('/sent/') || p === '/newsletter/confirmed/';

test('routes: every translated path is built in each language that has it, with the alternates of exactly those', () => {
  for (const page of pages) {
    for (const l of languagesOf(page)) {
      const path = localizePath(page, l);
      assert.ok(existsSync(new URL(`.${path}index.html`, dist)), `${path} is built`);
      const doc = html(path);
      const alt = [...doc.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], new URL(m[2]).pathname]);
      const hrefs = Object.fromEntries(alt);
      for (const x of locales) assert.equal(hrefs[x], hasPage(page, x) ? localizePath(page, x) : undefined, `${path}: hreflang ${x}`);
      assert.equal(hrefs['x-default'], page, `${path}: x-default`);
    }
  }
});

/** The links of a page's language menu, in order. */
const menuLinks = (doc) => {
  const menu = doc.match(/<details[^>]*data-language-menu[\s\S]*?<\/details>/)?.[0] ?? '';
  return [...menu.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1]);
};

test('routes: the language menu offers only the languages that have the page, each linking the same page', () => {
  for (const page of pages) {
    for (const l of languagesOf(page)) {
      const want = locales.filter((x) => hasPage(page, x)).map((x) => localizePath(page, x));
      assert.deepEqual(menuLinks(html(localizePath(page, l))), want, `${localizePath(page, l)}`);
    }
  }
});

test('routes: links between translated pages stay in the language; links to pages the language lacks go to English', () => {
  for (const page of pages) {
    for (const l of languagesOf(page).filter((x) => x !== defaultLocale)) {
      const doc = html(localizePath(page, l));
      // Every link but the language menu's own (those leave the language on purpose).
      const links = [...doc.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]).filter((a) => !a.includes('data-language'));
      const internal = links.map((a) => a.match(/ href="(\/[^"#?]*)/)?.[1]).filter((h) => h && !h.startsWith('//'));
      for (const h of internal) {
        if (/\.[a-z0-9]+$/.test(h) || h.startsWith('/_astro/') || h.startsWith('/api/')) continue;
        const own = h.startsWith(`/${l}/`) || h === `/${l}/`;
        if (own) assert.ok(hasPage(h.slice(l.length + 1) || '/', l), `${page} in ${l}: ${h} is not a page of ${l}`);
        else if (others.some((x) => h.startsWith(`/${x}/`))) assert.fail(`${page} in ${l}: ${h} leaves the language`);
        else assert.ok(!hasPage(h, l), `${page} in ${l}: ${h} is in ${l} but linked in English`);
      }
    }
  }
});

test('routes: an English-only page offers the home pages in the language menu, not its own translations', () => {
  const englishOnly = ['/docs/react/', '/showcase/submit/', '/imprint/', '/blog/'].filter((p) => isEnglishOnly(p));
  assert.ok(englishOnly.length, 'some English-only page to look at');
  for (const page of englishOnly.filter((p) => existsSync(new URL(`.${p}index.html`, dist)))) {
    const doc = html(page);
    assert.deepEqual(menuLinks(doc), locales.map((l) => (l === defaultLocale ? page : localizePath('/', l))), `${page}: itself, and every other language's home page`);
    for (const l of others) {
      assert.ok(doc.includes(`href="/${l}/"`), `${page} offers /${l}/`);
      assert.ok(!doc.includes(`href="/${l}${page}"`), `${page} must not offer /${l}${page}`);
    }
  }
});

test('routes: the sitemap lists the translated pages with the alternates they have, and not the thank-you pages', () => {
  const sitemap = readFileSync(new URL('sitemap-0.xml', dist), 'utf8');
  for (const page of pages.filter((p) => !unlisted(p))) {
    for (const l of languagesOf(page)) {
      const loc = `https://opensheetmusicdisplay.org${localizePath(page, l)}`;
      const entry = sitemap.split('<url>').find((u) => u.startsWith(`<loc>${loc}</loc>`));
      assert.ok(entry, `${loc} is in the sitemap`);
      for (const x of locales) {
        const listed = entry.includes(`hreflang="${x}" href="https://opensheetmusicdisplay.org${localizePath(page, x)}"`);
        assert.equal(listed, hasPage(page, x), `${loc} ${hasPage(page, x) ? 'lists' : 'must not list'} ${x}`);
      }
    }
  }
  assert.ok(!/\/sent\//.test(sitemap), 'no thank-you page');
  assert.ok(!/\/newsletter\/confirmed\//.test(sitemap), 'no newsletter confirmed page');
  assert.ok(!/\/404/.test(sitemap), 'no missing-page answer');
});

test("routes: a language's missing-page answer is a file, /<lang>/404.html, and the Worker answers with it", async () => {
  const noAlternates = (file) => {
    const doc = readFileSync(new URL(file, dist), 'utf8');
    assert.ok(!/<link[^>]+hreflang=/.test(doc), `${file}: no hreflang alternates (x-default included) on the missing-page answer`);
    assert.ok(!/og:locale:alternate/.test(doc), `${file}: no og:locale:alternate on the missing-page answer`);
  };
  noAlternates('./404.html');
  for (const l of others) {
    if (hasPage('/404/', l)) noAlternates(`./${l}/404.html`);
    assert.ok(!existsSync(new URL(`./${l}/404/`, dist)), `no folder dist/${l}/404/ (scripts/language-404.mjs)`);
    assert.equal(existsSync(new URL(`./${l}/404.html`, dist)), hasPage('/404/', l), `dist/${l}/404.html follows src/i18n/${l}/not-found.ts`);
    const res = await site.request(`/${l}/no-such-page/`);
    assert.equal(res.status, 404, l);
    const { localeInfo } = await import('../src/i18n/locales.ts');
    const lang = hasPage('/404/', l) ? localeInfo[l].htmlLang : 'en';
    assert.match(res.body, new RegExp(`<html lang="${lang}"`), `/${l}/no-such-page/ answers in ${lang}`);
  }
});

test('routes: the Worker serves each page in each language that has it', async () => {
  for (const page of pages) {
    for (const l of languagesOf(page).filter((x) => x !== defaultLocale)) {
      const res = await site.request(localizePath(page, l));
      assert.equal(res.status, 200, localizePath(page, l));
    }
  }
});

let ip = 100; // one address per post: the route limits leads per address
const post = (fields) =>
  site.request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': `192.0.2.${ip++}` },
    data: new URLSearchParams(fields).toString(),
  });
const lead = (locale, extra = {}) => ({
  locale,
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  confirmEmail: 'ada@example.com',
  message: 'We want to render our catalog.',
  company: '',
  'cf-turnstile-response': TURNSTILE.TOKEN,
  ...extra,
});

test('contact: from a translated form the answers go back to and on in that language', async () => {
  for (const l of others) {
    const ok = await post(lead(l, { email: `${l}@example.com`, confirmEmail: `${l}@example.com` }));
    assert.equal(ok.status, 303);
    assert.equal(ok.headers.location, `/${l}/custom-development/sent/`, l);
    assert.equal((await post(lead(l, { message: '' }))).headers.location, `/${l}/custom-development/?error=1`, l);
    assert.equal((await post(lead(l, { confirmEmail: 'other@example.com' }))).headers.location, `/${l}/custom-development/?error=mismatch`, l);
  }
  assert.equal((await post(lead('en'))).headers.location, '/custom-development/sent/');
  assert.equal((await post(lead('xx', { message: '' }))).headers.location, '/custom-development/?error=1', 'an unknown locale falls back to English');
});

// The form is in the build only when PUBLIC_TURNSTILE_SITE_KEY is set (a build without it shows the
// mail address), so this runs against a keyed build and is skipped against an unkeyed one.
test('contact: a keyed build puts the form, its locale and every error message on each translated page', (t) => {
  if (!/data-site-key/.test(html('/custom-development/'))) return t.skip('this build has no Turnstile site key');
  for (const l of others) {
    const doc = html(`/${l}/custom-development/`);
    assert.match(doc, new RegExp(`name="?locale"? value="?${l}"?`), l);
    for (const e of ['1', 'turnstile', 'mismatch', 'rate', 'restored']) assert.match(doc, new RegExp(`data-error="?${e}"?`), `${l}: message ${e}`);
  }
});

test('language redirect: a German browser moves from a page German has and leaves the others alone', async () => {
  const de = { headers: { 'Accept-Language': 'de-AT,de;q=0.9,en;q=0.8' } };
  for (const page of pages.filter((p) => hasPage(p, 'de'))) {
    const res = await site.request(page, de);
    assert.equal(res.status, 302, page);
    assert.equal(res.headers.location, `/de${page}`, page);
  }
  const kept = await site.request('/sponsor/?ref=x', de);
  assert.equal(kept.headers.location, '/de/sponsor/?ref=x');
  const missing = ['/docs/', '/docs/react/', '/docs/faq/', '/showcase/submit/', '/imprint/'].filter((p) => !hasPage(p, 'de'));
  assert.ok(missing.length, 'some page German lacks');
  for (const page of missing) {
    const res = await site.request(page, de);
    assert.equal(res.status, 200, `${page} stays`);
  }
  // A page another language has but French lacks stays English for a French browser.
  const fr = { headers: { 'Accept-Language': 'fr' } };
  for (const page of pages.filter((p) => !hasPage(p, 'fr') && languagesOf(p).length > 1)) {
    assert.equal((await site.request(page, fr)).status, 200, `${page} stays English for French`);
  }
  assert.equal((await site.request('/de/sponsor/', { headers: { 'Accept-Language': 'en' } })).status, 200);
  assert.equal((await site.request('/de/sponsor/', { headers: { Cookie: 'lang=fr' } })).headers.location, '/fr/sponsor/');
  assert.equal((await site.request('/fr/custom-development/', { headers: { Cookie: 'lang=en' } })).headers.location, '/custom-development/');
});

test('routes: every translated page declares its language (html lang, og:locale, header and footer text)', async () => {
  const { localeInfo } = await import('../src/i18n/locales.ts');
  for (const page of pages) {
    for (const l of languagesOf(page)) {
      const doc = html(localizePath(page, l));
      const where = localizePath(page, l);
      assert.match(doc, new RegExp(`<html lang="${localeInfo[l].htmlLang}"`), `${where}: html lang`);
      assert.ok(doc.includes(`og:locale" content="${localeInfo[l].og}"`), `${where}: og:locale`);
      assert.ok(doc.includes(`href="${l === defaultLocale ? '/' : `/${l}/`}"`), `${where}: header links home in the language`);
    }
  }
});
