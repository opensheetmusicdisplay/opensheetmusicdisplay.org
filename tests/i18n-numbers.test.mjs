// Numbers in the translated copy (src/i18n/format.ts): prices and sentences with a count.
// - A price is never typed into a sentence: the strings carry {price_<tier id>}, the page fills
//   it from src/data/sponsor-tiers.ts through formatUsd(), and the tier card prints the same
//   amount in the same form (checked in the build, in every language).
// - A sentence with a count has the plural forms its language needs: for 0, 1, 2, 5, 22 and 37,
//   the form Intl.PluralRules picks is written out, never left to the `other` fallback.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { locales, localizePath } from '../src/i18n/locales.ts';
import { formatUsd, formatNumber, plural, pluralForm } from '../src/i18n/format.ts';
import { tiers } from '../src/data/sponsor-tiers.ts';
import { assertFreshBuild } from './helpers/worker.mjs';

const COUNTS = [0, 1, 2, 5, 22, 37];
/** Languages whose rules put 0 under `one` and which mean it: French writes "0 étoile". */
const ZERO_SINGULAR = ['fr'];
/**
 * Sentences worded to be right for every number, in every language: "…on GitHub: {contributors} so
 * far.", "…: bisher {contributors}." A translation keeps them so: no noun or verb after the number.
 */
const REWORDED = ['about.ts team.contributors'];
/** Table cells of bare numbers under a label that names them ("npm downloads a week · GitHub stars"), in every language. */
const BARE_NUMBERS = ['compare.ts downloads.vexflow'];
/** Another product's price, quoted as its maker states it on a date, in every language (not a sponsor tier). */
const QUOTED_PRICES = ['compare.ts services.soundslice'];
const i18n = new URL('../src/i18n/', import.meta.url);
const files = readdirSync(new URL('./en/', i18n)).filter((f) => f.endsWith('.ts'));

/** Every strings file of every language: [locale, file, exported object]. */
async function stringsFiles() {
  const out = [];
  for (const locale of locales) {
    for (const file of files) {
      let mod;
      try {
        mod = await import(new URL(`./${locale}/${file}`, i18n).href);
      } catch {
        continue; // A file a language doesn't have falls back to English.
      }
      out.push([locale, file, mod.default]);
    }
  }
  return out;
}

const isPlural = (v) => v && typeof v === 'object' && !Array.isArray(v) && typeof v.other === 'string';

/** [path, value] of every string and every plural object in a strings file. */
function* walk(value, path = '') {
  if (typeof value === 'string') yield [path, value];
  else if (isPlural(value)) yield [path, value];
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) yield* walk(v, path ? `${path}.${k}` : k);
}

test('numbers: formatUsd writes US dollars the way each language expects, never as a bare peso or real', () => {
  const expected = {
    en: ['$14', '$1,990'],
    de: ['14 $', '1 990 $'],
    es: ['14 US$', '1990 US$'],
    pt: ['US$ 14', 'US$ 1.990'],
    fr: ['14 $US', '1 990 $US'],
    it: ['14 USD', '1990 USD'],
    pl: ['14 USD', '1990 USD'],
    zh: ['US$14', 'US$1,990'],
    ja: ['$14', '$1,990'],
    ko: ['US$14', 'US$1,990'],
  };
  // ICU puts no-break spaces between amount and symbol; compare with plain spaces.
  const plain = (s) => s.replace(/[  ]/g, ' ');
  for (const locale of locales) {
    assert.deepEqual([formatUsd(locale, 14), formatUsd(locale, 1990)].map(plain), expected[locale], locale);
    assert.doesNotMatch(formatUsd(locale, 14), / /, `${locale}: the amount never breaks from its symbol`);
    // The digits are the language's own number, grouped as the counts on the same page.
    assert.ok(formatUsd(locale, 1990).includes(formatNumber(locale, 1990)), `${locale}: ${formatUsd(locale, 1990)} groups as ${formatNumber(locale, 1990)}`);
  }
});

test('numbers: no strings file types a price into a sentence', async () => {
  for (const [locale, file, strings] of await stringsFiles()) {
    for (const [path, value] of walk(strings)) {
      if (QUOTED_PRICES.includes(`${file} ${path}`)) continue;
      for (const text of isPlural(value) ? Object.values(value) : [value]) {
        assert.doesNotMatch(text, /(US)?\$\s?\d|\d\s?(\$|US\$|\$US|USD)|\bUSD\s?\d/, `${locale}/${file} ${path}: ${text}`);
      }
    }
  }
});

test('numbers: every sentence with a count has the plural forms its language needs', async () => {
  let plurals = 0;
  for (const [locale, file, strings] of await stringsFiles()) {
    for (const [path, value] of walk(strings)) {
      const where = `${locale}/${file} ${path}`;
      if (!isPlural(value)) {
        // A count outside plural forms would read wrong for some number in some language, unless
        // the sentence is worded so that no noun or verb depends on the number.
        if (REWORDED.includes(`${file} ${path}`) || BARE_NUMBERS.includes(`${file} ${path}`)) continue;
        assert.doesNotMatch(value, /\{(count|stars|contributors)\}/, `${where}: a count outside plural forms`);
        continue;
      }
      plurals++;
      // Where the rules file 0 under `one` (pt, fr), the entry says which 0 the language writes: a
      // `zero` form where 0 takes the plural (Brazilian Portuguese: "0 patrocinadores"); none where
      // the singular is meant (French: "0 sponsor soutient", "0 étoile", see src/i18n/README.md).
      if (pluralForm(locale, { one: '', other: '' }, 0) === 'one') {
        if (ZERO_SINGULAR.includes(locale)) assert.equal(value.zero, undefined, `${where}: ${locale} writes the singular for 0`);
        else assert.equal(typeof value.zero, 'string', `${where}: 0 takes the plural in ${locale}, so it needs a zero form`);
      }
      for (const n of COUNTS) {
        const form = pluralForm(locale, value, n);
        assert.equal(typeof value[form], 'string', `${where}: no "${form}" form for ${n}`);
        const text = plural(locale, value, n);
        assert.ok(text.includes(formatNumber(locale, n)), `${where} for ${n}: ${text}`);
        assert.doesNotMatch(text, /\{\w+\}/, `${where} for ${n}: a placeholder left`);
      }
    }
  }
  // sponsor (2), home (1), community (2), in all ten languages; demo (1) in each language that has it.
  const withDemo = (await stringsFiles()).filter(([, file]) => file === 'demo.ts').length;
  assert.equal(plurals, 5 * locales.length + withDemo);
});

test('numbers: the forms say what the language says for each number', async () => {
  const sponsor = async (l) => (await import(new URL(`./${l}/sponsor.ts`, i18n).href)).default;
  const community = async (l) => (await import(new URL(`./${l}/community.ts`, i18n).href)).default;
  const en = await sponsor('en');
  assert.equal(plural('en', en.wall.count, 1), '1 sponsor supports OSMD on GitHub today.');
  assert.equal(plural('en', en.wall.count, 22), '22 sponsors support OSMD on GitHub today.');
  assert.equal(plural('en', en.wall.count, 0), '0 sponsors support OSMD on GitHub today.');
  const pl = await community('pl');
  assert.equal(plural('pl', pl.contributors, 1), '1 osoba dodała kod do OSMD w serwisie GitHub.');
  assert.equal(plural('pl', pl.contributors, 2), '2 osoby dodały kod do OSMD w serwisie GitHub.');
  assert.equal(plural('pl', pl.contributors, 22), '22 osoby dodały kod do OSMD w serwisie GitHub.');
  assert.equal(plural('pl', pl.contributors, 5), '5 osób dodało kod do OSMD w serwisie GitHub.');
  assert.equal(plural('pl', pl.contributors, 37), '37 osób dodało kod do OSMD w serwisie GitHub.');
  assert.equal(plural('pl', pl.stars, 22), 'Repozytorium ma 22 gwiazdki.');
  assert.equal(plural('pl', pl.stars, 0), 'Repozytorium ma 0 gwiazdek.');
  const pt = await sponsor('pt');
  assert.match(plural('pt', pt.wall.count, 0), /^0 patrocinadores /, 'Brazilian Portuguese: 0 takes the plural');
  assert.match(plural('pt', pt.wall.count, 1), /^1 patrocinador /);
  const fr = await sponsor('fr');
  assert.match(plural('fr', fr.wall.count, 0), /^0 sponsor soutient/, 'French: 0 takes the singular');
  const frHome = (await import(new URL('./fr/home.ts', i18n).href)).default;
  assert.equal(plural('fr', frHome.hero.stars, 0), '0 étoile', 'French: 0 takes the singular, on purpose');
  const ptHome = (await import(new URL('./pt/home.ts', i18n).href)).default;
  assert.equal(plural('pt', ptHome.hero.stars, 0), '0 estrelas', 'Brazilian Portuguese: 0 takes the plural');
  for (const l of ['zh', 'ja', 'ko']) {
    const s = await sponsor(l);
    assert.deepEqual(Object.keys(s.wall.count), ['other'], `${l}: one form, no plural`);
  }
});

// In the build: the card and every sentence about the same tier print the same amount.
const dist = new URL('../dist/', import.meta.url);
const html = (path) => readFileSync(new URL(`.${path}index.html`, dist), 'utf8');
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/&#36;/g, '$').replace(/&amp;/g, '&');

test('numbers: on /sponsor/ in every language, the tier cards and the sentences print the same prices', () => {
  assertFreshBuild();
  for (const locale of locales) {
    const page = html(localizePath('/sponsor/', locale));
    const cards = [...page.matchAll(/text-\[1\.8rem\][^>]*>([^<]*)<span/g)].map((m) => text(m[1]).trim());
    const where = localizePath('/sponsor/', locale);
    assert.deepEqual(cards, tiers.map((t) => formatUsd(locale, t.price)), `${where}: the tier cards`);
    const lowest = formatUsd(locale, tiers[0].price);
    const body = text(page);
    // The hero and the first FAQ answer name the lowest tier's price, exactly as its card.
    assert.ok(body.split(lowest).length - 1 >= 3, `${where}: ${lowest} on the card, in the hero and in the FAQ`);
    assert.doesNotMatch(body, /\{price_\w+\}/, `${where}: a price placeholder left`);
    // The highest price groups its digits as the page's counts do (formatNumber).
    const highest = Math.max(...tiers.map((t) => t.price));
    assert.ok(cards.at(-1).includes(formatNumber(locale, highest)), `${where}: ${cards.at(-1)} groups as ${formatNumber(locale, highest)}`);
  }
});
