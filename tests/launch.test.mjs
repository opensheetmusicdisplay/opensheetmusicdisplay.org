// The launched state, checked on the build: search engines may index every page the sitemap
// lists, and only those. `prelaunch: true` in src/site.config.ts (noindex on every page) fails
// the first test; a page that loses its own noindex, or lands in the sitemap, fails the second.
// - robots.txt is the kit's (@phonicscore/astro-kit routes/robots.txt.js, generated from `site` in
//   astro.config.mjs because there is no public/robots.txt). It does not read `prelaunch`: it
//   allows everything before and after the launch, and noindex did the keeping out.
// - The response header half (no X-Robots-Tag on opensheetmusicdisplay.org, noindex on a
//   workers.dev address, through the local Worker) is tests/headers.test.mjs, "headers: noindex on
//   a workers.dev address only".
// - The Worker's addresses: the Custom Domain on the apex, and workers.dev kept on beside it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { unstable_readConfig } from 'wrangler';
import { at, assertFreshBuild } from './helpers/worker.mjs';
import { locales, languagesOf, localizePath, hasPage } from '../src/i18n/locales.ts';

const SITE = 'https://opensheetmusicdisplay.org';
const read = (file) => readFileSync(at(`dist/${file}`), 'utf8');
const head = (file) => read(file).split('</head>')[0];
/** The robots meta's content, or null when the page has none. */
const robots = (html) => html.match(/<meta\s+name="robots"\s+content="([^"]*)"/)?.[1] ?? null;
const canonical = (html) => html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/)?.[1] ?? null;

/** Every address in the built sitemap, through sitemap-index.xml. */
function sitemap() {
  const parts = [...read('sitemap-index.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(parts.length >= 1, 'sitemap-index.xml lists its sitemaps');
  return parts.flatMap((part) => {
    assert.ok(part.startsWith(`${SITE}/`), `sitemap part ${part} is on the domain`);
    return [...read(new URL(part).pathname.slice(1)).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  });
}

test('launch: every sitemap address is a page without noindex, with its canonical on the domain', () => {
  assertFreshBuild();
  const urls = sitemap();
  assert.ok(urls.length > 400, `the sitemap lists the site (${urls.length})`);
  assert.ok(urls.includes(`${SITE}/`) && urls.includes(`${SITE}/de/`) && urls.includes(`${SITE}/privacy-policy/`), 'home, a translated home, the privacy policy');
  const indexed = [];
  for (const url of urls) {
    assert.ok(url.startsWith(`${SITE}/`), `${url} is on ${SITE}`);
    const { pathname } = new URL(url);
    assert.ok(pathname.endsWith('/'), `${url} is a page address (trailing slash)`);
    const file = `${decodeURI(pathname).slice(1)}index.html`;
    assert.ok(existsSync(at(`dist/${file}`)), `${url} has dist/${file}`);
    const html = head(file);
    const meta = robots(html);
    assert.ok(meta === null || !/noindex/.test(meta), `${url} carries robots "${meta}"`);
    assert.equal(canonical(html), url, `${url}: canonical`);
    indexed.push(url);
  }
  assert.equal(indexed.length, urls.length);
});

/** The pages that stay out of search engines, in every language that has them. */
function keptOut() {
  const pages = ['404.html'];
  for (const l of locales.filter((x) => x !== 'en' && hasPage('/404/', x))) pages.push(`${l}/404.html`);
  for (const page of ['/custom-development/sent/', '/github-sponsor-sign-up/sent/', '/newsletter/confirmed/']) {
    const langs = languagesOf(page);
    assert.ok(langs.includes('en'), `${page} is built in English`);
    for (const l of langs) pages.push(`${localizePath(page, l).slice(1)}index.html`);
  }
  return pages;
}

test('launch: the missing-page answers, thank-you pages and confirmed pages keep noindex and stay out of the sitemap', () => {
  assertFreshBuild();
  const pages = keptOut();
  // Ten missing-page answers if every language has one; at least English and the forms' pages.
  assert.ok(pages.length >= 1 + 3 * locales.length, `kept-out pages found (${pages.length})`);
  const listed = new Set(sitemap().map((u) => new URL(u).pathname));
  for (const file of pages) {
    assert.ok(existsSync(at(`dist/${file}`)), `dist/${file} exists`);
    assert.match(robots(head(file)) ?? '', /noindex/, `dist/${file} carries noindex`);
    const pathname = `/${file.replace(/index\.html$/, '')}`;
    for (const p of [pathname, pathname.replace(/404\.html$/, '404/')]) assert.ok(!listed.has(p), `the sitemap lists ${p}`);
  }
});

test('launch: robots.txt allows crawling and names the sitemap index', () => {
  assertFreshBuild();
  assert.ok(!existsSync(at('public/robots.txt')), 'no public/robots.txt: the kit generates robots.txt');
  const txt = read('robots.txt');
  assert.equal(txt, `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap-index.xml\n`);
  assert.doesNotMatch(txt, /Disallow/i);
  assert.ok(existsSync(at('dist/sitemap-index.xml')), 'the sitemap index it names is built');
});

test('launch: the Worker answers on the domain as a Custom Domain and keeps its workers.dev address', () => {
  const config = unstable_readConfig({ config: at('wrangler.jsonc') });
  assert.deepEqual(config.routes, [{ pattern: 'opensheetmusicdisplay.org', custom_domain: true }]);
  // Without it, a deploy with routes would turn workers.dev off (Cloudflare infers false).
  assert.equal(config.workers_dev, true);
});
