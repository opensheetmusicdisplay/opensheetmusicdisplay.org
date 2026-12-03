// The home page's "Trusted by" section (src/components/TrustedBy.astro, src/data/trusted.ts) and
// the three showcase cards further down (Home.astro), on the built pages of all ten languages:
// - every showcase entry with a logo is in the row with a link to its own site; an entry without a
//   logo is not; MyGroove (no showcase entry) is there with its address; the row runs A to Z;
// - "Our own projects" lists the five products in their order, under the section's h3;
// - every link in the section has text; no home page carries a name we keep off this site, as a
//   word or as an address (the list is not in the repository: tests/helpers/off-site-names.mjs;
//   without it that test skips, or fails where OFF_SITE_NAMES_REQUIRED is true);
// - every tile is one icon with one decorative picture and the name in an element that is shown on
//   hover and focus (data-reveal="hover"); no title attribute. The reveal itself (nothing visible
//   by default, the name on hover and on keyboard focus, nothing moving, no horizontal scroll at
//   320 px) needs a browser: see the pull request that made the tiles icons;
// - each language has both headings in its words;
// - the home page's three showcase cards are the ones src/data/home-projects.ts names, in its
//   order, and every id there has an entry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { at, assertFreshBuild } from './helpers/worker.mjs';
import { assertListSupplied, findOffSiteNames, lineAt, skipWithoutList } from './helpers/off-site-names.mjs';
import { locales, defaultLocale, hasPage, localizePath } from '../src/i18n/locales.ts';
import { homeProjects } from '../src/data/home-projects.ts';

const HEADINGS = {
  en: ['Trusted by', 'Our own projects'],
  de: ['Sie vertrauen auf OSMD', 'Unsere eigenen Projekte'],
  es: ['Confían en OSMD', 'Nuestros propios proyectos'],
  pt: ['Quem confia no OSMD', 'Nossos próprios projetos'],
  fr: ['Ils font confiance à OSMD', 'Nos propres projets'],
  it: ['Si fidano di OSMD', 'I nostri progetti'],
  pl: ['Zaufali OSMD', 'Nasze własne projekty'],
  zh: ['他们信赖 OSMD', '我们自己的项目'],
  ja: ['OSMDを信頼するプロジェクト', '私たちのプロジェクト'],
  ko: ['OSMD를 신뢰하는 프로젝트', '자체 프로젝트'],
};
const EXTRAS = [{ name: 'MyGroove', url: 'https://mygroove.app/' }];
const OWN = [
  { name: 'OSMD for WordPress', url: 'https://osmd-wp.com/' },
  { name: 'OSME', url: 'https://opensheetmusiceducation.org/' },
  { name: 'musicxml.tools', url: 'https://musicxml.tools/' },
  { name: 'PracticeBird', url: 'https://practicebird.com/' },
  { name: 'Sawti', url: 'https://sawti.app/' },
];

const home = (l) => readFileSync(at(`dist/${l === defaultLocale ? '' : `${l}/`}index.html`), 'utf8');
const text = (html) =>
  html
    .replace(/<wbr\b[^>]*>/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
/** The section, from its opening tag to its closing tag (it holds no nested section). */
const sectionOf = (html) => {
  const start = html.search(/<section\b[^>]*aria-labelledby="trusted-by"/);
  assert.ok(start >= 0, 'the home page has the "Trusted by" section');
  return html.slice(start, html.indexOf('</section>', start) + '</section>'.length);
};
const listOf = (section, name) => {
  const m = section.match(new RegExp(`<ul\\b[^>]*data-trusted="${name}"[^>]*>([\\s\\S]*?)</ul>`));
  assert.ok(m, `the section has its "${name}" list`);
  return m[1];
};
const linksOf = (html) => [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ href: m[1], text: text(m[2]), inner: m[2] }));

/** The showcase entries with the fields this test needs, read from their front matter. */
const entries = readdirSync(at('src/content/showcase'))
  .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .map((f) => {
    const front = readFileSync(path.join(at('src/content/showcase'), f), 'utf8').split(/^---$/m)[1] ?? '';
    const field = (k) => front.match(new RegExp(`^${k}:\\s*(\\S.*?)\\s*$`, 'm'))?.[1]?.replace(/^(["'])(.*)\1$/, '$2');
    return { id: f.replace(/\.md$/, ''), name: field('name'), url: field('url'), logo: field('logo') };
  });
const withLogo = entries.filter((e) => e.logo);
const withoutLogo = entries.filter((e) => !e.logo);

test('trusted by: every showcase entry with a logo, plus MyGroove, A to Z, each a link to its site', () => {
  assertFreshBuild();
  assert.ok(withLogo.length >= 9, 'the showcase entries with a logo were read');
  for (const l of locales) {
    const row = linksOf(listOf(sectionOf(home(l)), 'row'));
    for (const e of [...withLogo, ...EXTRAS]) {
      const link = row.find((a) => a.href === e.url);
      assert.ok(link, `${l}: ${e.name} is in the row with a link to ${e.url}`);
      assert.equal(link.text, e.name, `${l}: ${e.url} carries the name ${e.name}`);
    }
    assert.equal(row.length, withLogo.length + EXTRAS.length, `${l}: nothing else is in the row`);
    const names = row.map((a) => a.text);
    assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })), `${l}: the row runs A to Z`);
  }
});

test('trusted by: an entry without a logo is not in the section', () => {
  assertFreshBuild();
  assert.ok(withoutLogo.length > 0, 'there are entries without a logo to check (trackswitch, EasyPlay28, Challan viewer today)');
  const section = sectionOf(home('en'));
  for (const e of withoutLogo) {
    assert.ok(!section.includes(`href="${e.url}"`), `${e.id}: no link to ${e.url}`);
    assert.ok(!text(section).includes(e.name), `${e.id}: its name isn't there`);
  }
});

test('trusted by: our own projects, in order, under the h3', () => {
  assertFreshBuild();
  for (const l of locales) {
    const section = sectionOf(home(l));
    const h3 = section.search(/<h3\b/);
    const own = section.search(/<ul\b[^>]*data-trusted="own"/);
    assert.ok(h3 >= 0 && own > h3, `${l}: the own projects' list follows the h3`);
    assert.ok(section.search(/<ul\b[^>]*data-trusted="row"/) < h3, `${l}: the row comes before the h3`);
    const links = linksOf(listOf(section, 'own'));
    assert.deepEqual(
      links.map((a) => ({ name: a.text, url: a.href })),
      OWN,
      `${l}: OSMD for WordPress, OSME, musicxml.tools, PracticeBird, Sawti`
    );
  }
});

test('trusted by: every link has text, every logo is decorative', () => {
  assertFreshBuild();
  for (const l of locales) {
    const section = sectionOf(home(l));
    const links = linksOf(section);
    assert.equal(links.length, withLogo.length + EXTRAS.length + OWN.length, `${l}: one link per tile`);
    for (const a of links) {
      assert.ok(a.text.length > 0, `${l}: the link to ${a.href} has text`);
      for (const img of a.inner.match(/<img\b[^>]*>/g) ?? []) assert.match(img, /\salt(=""|(?=[\s>]))/, `${l}: ${a.href}: the logo is decorative`);
      for (const svg of a.inner.match(/<svg\b[^>]*>/g) ?? []) assert.match(svg, /aria-hidden="true"/, `${l}: ${a.href}: the mark is hidden`);
    }
  }
});

test('trusted by: app icons, the name shown on hover or focus, never as a title', () => {
  assertFreshBuild();
  for (const l of locales) {
    const section = sectionOf(home(l));
    assert.doesNotMatch(section, /\stitle=/, `${l}: no title attribute in the section (it would double the name)`);
    for (const a of linksOf(section)) {
      // One icon, holding the one picture, and one name element that carries the hover reveal.
      assert.equal(a.inner.match(/class="[^"]*\bicon\b/g)?.length ?? 0, 1, `${l}: ${a.href}: one icon`);
      assert.equal((a.inner.match(/<(img|svg)\b/g) ?? []).length, 1, `${l}: ${a.href}: one picture`);
      const names = [...a.inner.matchAll(/<span\b([^>]*)>((?:[^<]|<wbr\b[^>]*>)*)<\/span>/g)].filter((m) => /\bclass="[^"]*\bname\b/.test(m[1]));
      assert.equal(names.length, 1, `${l}: ${a.href}: one name element`);
      assert.match(names[0][1], /\sdata-reveal="hover"/, `${l}: ${a.href}: the name is revealed on hover and focus`);
      assert.equal(text(names[0][2]), a.text, `${l}: ${a.href}: the name element holds the link's whole text`);
    }
  }
});

test('trusted by: no home page carries a name we keep off this site', { skip: skipWithoutList }, () => {
  // Without the list: skipped, or failed where OFF_SITE_NAMES_REQUIRED is true (CI's runs with secrets).
  assertListSupplied();
  assertFreshBuild();
  // The message says where, never the matched text: the item's number in the list, file, line, character.
  for (const l of locales) {
    const file = `dist/${l === defaultLocale ? '' : `${l}/`}index.html`;
    const html = home(l);
    const hits = findOffSiteNames(html, ['word', 'domain']).map(
      (h) => `${l}: ${file} line ${lineAt(html, h.index)}, character ${h.index}: a name we keep off this site (item ${h.item} of the list, ${h.kind === 'word' ? 'as a word' : 'as an address'})`
    );
    assert.ok(hits.length === 0, hits.join('\n'));
  }
});

test('trusted by: both headings in each language', () => {
  assertFreshBuild();
  for (const l of locales) {
    const section = sectionOf(home(l));
    const [h2, own] = HEADINGS[l];
    assert.equal(text(section.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? ''), h2, `${l}: the h2`);
    assert.equal(text(section.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] ?? ''), own, `${l}: the h3`);
  }
});

test('home page showcase cards: Halbestunde, Vivifica and MuseFlow, in this order', () => {
  assertFreshBuild();
  // Each card links the entry in the page's language where the language has it, else in English
  // (the availability table, src/i18n/available.gen.ts).
  for (const l of locales) {
    const hrefs = [...home(l).matchAll(/<article\b[\s\S]*?href="((?:\/[a-z]{2})?\/showcase\/[^/"]+\/)"[\s\S]*?<\/article>/g)].map((m) => m[1]);
    const want = homeProjects.map((id) => (hasPage(`/showcase/${id}/`, l) ? localizePath(`/showcase/${id}/`, l) : `/showcase/${id}/`));
    assert.deepEqual(hrefs, want, `${l}: the three cards`);
  }
});

test('home page showcase cards: every id in src/data/home-projects.ts has a showcase entry', () => {
  assert.ok(homeProjects.length > 0, 'the list names entries');
  for (const id of homeProjects) assert.ok(entries.some((e) => e.id === id), `${id} has an entry in src/content/showcase/`);
});
