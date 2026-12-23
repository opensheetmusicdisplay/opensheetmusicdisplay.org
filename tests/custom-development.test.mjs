// The case studies on the built /custom-development/ page: all four name their clients, OKTAV,
// MyGroove (a former client), Parsons Music and MARSCHPAT. Every language carries the four names in
// Latin script, and the third and fourth labels read as below. Each box shows its client's logo,
// decorative (alt=""), from our own domain. MyGroove's text describes finished work: no years.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { at, assertFreshBuild } from './helpers/worker.mjs';
import { locales, defaultLocale } from '../src/i18n/locales.ts';

const page = (l) => readFileSync(at(`dist/${l === defaultLocale ? '' : `${l}/`}custom-development/index.html`), 'utf8');
/** The case labels: the kickers between the case studies' heading and the next section's. */
const labels = (html) => [...html.slice(html.indexOf('id="cases-h2"'), html.indexOf('id="process-h2"')).matchAll(/<p class="kicker m-0"[^>]*>([^<]*)<\/p>/g)].map((m) => m[1]);

test('custom development (en): the four case studies name OKTAV, MyGroove, Parsons Music and MARSCHPAT', () => {
  assertFreshBuild();
  const html = page('en');
  assert.deepEqual(labels(html), [
    'For OKTAV, a digital sheet music service',
    'For MyGroove, a music education app',
    'For Parsons Music, a music company in Hong Kong',
    'For MARSCHPAT, digital sheet music for wind bands',
  ]);
  assert.match(html, /For OKTAV/);
  assert.match(html, /For MyGroove/);
  assert.match(html, /For Parsons Music/);
  assert.match(html, /Four projects we built/);
  assert.match(html, /for four clients/);
  assert.doesNotMatch(html, /names stay off this page/);
});

// The third label in every language: the name in Latin script, the description as before.
const THIRD = {
  en: 'For Parsons Music, a music company in Hong Kong',
  de: 'Für Parsons Music, ein Musikunternehmen in Hongkong',
  es: 'Para Parsons Music, una empresa musical de Hong Kong',
  fr: 'Pour Parsons Music, une entreprise musicale de Hong Kong',
  it: 'Per Parsons Music, un’azienda musicale di Hong Kong',
  ja: '香港の音楽企業のParsons Music向け',
  ko: '홍콩의 음악 회사 Parsons Music을 위해',
  pl: 'Dla Parsons Music, firmy muzycznej z Hongkongu',
  pt: 'Para a Parsons Music, uma empresa de música em Hong Kong',
  zh: '为香港音乐公司 Parsons Music',
};

// The fourth label in every language.
const FOURTH = {
  en: 'For MARSCHPAT, digital sheet music for wind bands',
  de: 'Für MARSCHPAT, digitale Noten für die Blasmusik',
  es: 'Para MARSCHPAT, partituras digitales para bandas de música',
  fr: 'Pour MARSCHPAT, des partitions numériques pour orchestres d’harmonie',
  it: 'Per MARSCHPAT, spartiti digitali per bande musicali',
  ja: '吹奏楽のデジタル楽譜を手がけるMARSCHPAT向け',
  ko: '관악단을 위한 디지털 악보 서비스 MARSCHPAT을 위해',
  pl: 'Dla MARSCHPAT, systemu cyfrowych nut dla orkiestr dętych',
  pt: 'Para a MARSCHPAT, partituras digitais para bandas',
  zh: '为管乐团数字乐谱服务商 MARSCHPAT',
};

test('custom development: every language names all four clients in its labels', async () => {
  assertFreshBuild();
  assert.deepEqual(Object.keys(THIRD).sort(), [...locales].sort());
  assert.deepEqual(Object.keys(FOURTH).sort(), [...locales].sort());
  for (const l of locales) {
    const { default: c } = await import(`../src/i18n/${l}/custom-development.ts`);
    assert.equal(c.cases.items.length, 4, `${l}: four case studies`);
    const [one, two, three, four] = c.cases.items.map((i) => i.label);
    assert.match(one, /OKTAV/, `${l}: case one`);
    assert.match(two, /MyGroove/, `${l}: case two`);
    assert.match(three, /Parsons Music/, `${l}: case three`);
    assert.equal(three, THIRD[l], `${l}: case three`);
    assert.match(four, /MARSCHPAT/, `${l}: case four`);
    assert.equal(four, FOURTH[l], `${l}: case four`);
    assert.deepEqual(labels(page(l)), [one, two, three, four].map((s) => s.replace(/&/g, '&amp;')), `${l}: the built page`);
  }
});

/** The case-study boxes (<article>) between the case studies' heading and the next section's. */
const boxes = (html) => html.slice(html.indexOf('id="cases-h2"'), html.indexOf('id="process-h2"')).split('<article').slice(1);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s>/])`));

test('custom development: every language shows the four clients\' logos, one in each box, from our own domain', () => {
  assertFreshBuild();
  for (const l of locales) {
    const html = page(l);
    const found = boxes(html);
    assert.equal(found.length, 4, `${l}: four case-study boxes`);
    const srcs = found.map((box, i) => {
      const logos = [...box.matchAll(/<div class="case-logo[^"]*"[^>]*>\s*(<img[^>]*>)/g)].map((m) => m[1]);
      assert.equal(logos.length, 1, `${l}: one logo in box ${i + 1}`);
      const img = logos[0];
      const src = attr(img, 'src')?.[1] ?? '';
      assert.match(src, /^\/_astro\/[^/]+\.(svg|png|webp|avif)$/, `${l}: box ${i + 1} logo served from our own domain (${src})`);
      assert.match(attr(img, 'width')?.[1] ?? '', /^\d+$/, `${l}: box ${i + 1} logo width`);
      assert.match(attr(img, 'height')?.[1] ?? '', /^\d+$/, `${l}: box ${i + 1} logo height`);
      const alt = attr(img, 'alt');
      assert.ok(alt && (alt[1] ?? '') === '', `${l}: box ${i + 1} logo has alt=""`);
      assert.doesNotMatch(box.slice(0, box.indexOf(img)), /<a[\s>]/, `${l}: box ${i + 1} logo is not a link`);
      return src;
    });
    assert.match(srcs[0], /oktav/, `${l}: OKTAV's logo in the first box`);
    assert.match(srcs[1], /mygroove/, `${l}: MyGroove's logo in the second box`);
    assert.match(srcs[2], /parsons-music/, `${l}: Parsons Music's logo in the third box`);
    assert.match(srcs[3], /marschpat/, `${l}: MARSCHPAT's logo in the fourth box`);
  }
});

test('custom development: the fourth case study has no "In numbers" box, the other three keep theirs', async () => {
  assertFreshBuild();
  for (const l of locales) {
    const { default: c } = await import(`../src/i18n/${l}/custom-development.ts`);
    const found = boxes(page(l));
    const label = c.cases.factsLabel.replace(/&/g, '&amp;');
    found.forEach((box, i) => {
      const hasFacts = box.includes(`>${label}</p>`);
      assert.equal(hasFacts, i < 3, `${l}: box ${i + 1} ${i < 3 ? 'shows' : 'has no'} "In numbers"`);
    });
    assert.equal(c.cases.items[3].facts, undefined, `${l}: no facts for case four`);
  }
});

test('custom development: MyGroove\'s case study names no year, in any language', async () => {
  assertFreshBuild();
  const year = /\b(?:19|20)\d\d\b/;
  for (const l of locales) {
    const { default: c } = await import(`../src/i18n/${l}/custom-development.ts`);
    assert.doesNotMatch(JSON.stringify(c.cases.items[1]), year, `${l}: the strings`);
    assert.doesNotMatch(boxes(page(l))[1].replace(/<[^>]*>/g, ' '), year, `${l}: the built page`);
  }
});
