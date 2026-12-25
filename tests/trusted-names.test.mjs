// The names under the home page's logo tiles (src/components/TrustedBy.astro): a name too long for one
// line breaks before a dot ("musicxml" / ".tools") or before a capital inside it ("Note" / "Cascade"),
// through a <wbr> that adds no character. On the built home page of all ten languages:
// - the musicxml.tools tile's name holds `musicxml<wbr>.tools` (Astro adds its scoped-style attribute to the tag);
// - a name with a capital after a small letter has a <wbr> before each such capital, and no name has
//   one anywhere else;
// - in every tile the name's text, without tags, is the link's name (the <wbr> changes nothing a
//   screen reader or a search reads).
// Where the line really breaks needs a browser (Chromium and WebKit, 320 to 1440 px).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { at, assertFreshBuild } from './helpers/worker.mjs';
import { locales, defaultLocale } from '../src/i18n/locales.ts';

const home = (l) => readFileSync(at(`dist/${l === defaultLocale ? '' : `${l}/`}index.html`), 'utf8');
const text = (html) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
const sectionOf = (html) => {
  const start = html.search(/<section\b[^>]*aria-labelledby="trusted-by"/);
  assert.ok(start >= 0, 'the home page has the "Trusted by" section');
  return html.slice(start, html.indexOf('</section>', start) + '</section>'.length);
};
const tiles = (section) =>
  [...section.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => {
    const name = m[2].match(/<span\b[^>]*\bclass="[^"]*\bname\b[^"]*"[^>]*>([\s\S]*?)<\/span>/);
    assert.ok(name, `${m[1]}: the tile has a name element`);
    return { href: m[1], link: text(m[2]), nameHtml: name[1], name: text(name[1]) };
  });

test('tile names: musicxml.tools breaks before the dot', () => {
  assertFreshBuild();
  for (const l of locales) {
    const tile = tiles(sectionOf(home(l))).find((t) => t.href === 'https://musicxml.tools/');
    assert.ok(tile, `${l}: the musicxml.tools tile is there`);
    assert.match(tile.nameHtml, /^musicxml<wbr\b[^>]*>\.tools$/, `${l}: musicxml<wbr>.tools`);
  }
});

test('tile names: a break before a capital inside a name, before a dot, and nowhere else', () => {
  assertFreshBuild();
  const breaks = (nameHtml) => nameHtml.trim().split(/<wbr\b[^>]*>/).map((part) => text(part));
  for (const l of locales) {
    const all = tiles(sectionOf(home(l)));
    const at = (href) => breaks(all.find((t) => t.href === href)?.nameHtml ?? '');
    assert.deepEqual(at('https://practicebird.com/'), ['Practice', 'Bird'], `${l}: PracticeBird`);
    assert.deepEqual(at('https://osmd-wp.com/'), ['OSMD for Word', 'Press'], `${l}: OSMD for WordPress`);
    assert.deepEqual(at('https://opensheetmusiceducation.org/'), ['OSME'], `${l}: OSME has only capitals, so no break`);
    for (const t of all) {
      const want = t.name.replace(/(\p{Ll})(?=\p{Lu})|([\p{L}\p{N}])(?=\.[\p{L}\p{N}])/gu, '$&|').split('|');
      assert.deepEqual(breaks(t.nameHtml), want.map((part) => part.trim()), `${l}: ${t.name}`);
    }
  }
});

test('tile names: the name element holds the link\'s whole text, whatever the <wbr>', () => {
  assertFreshBuild();
  for (const l of locales) {
    const all = tiles(sectionOf(home(l)));
    assert.ok(all.length >= 14, `${l}: the tiles were read`);
    for (const t of all) assert.equal(t.name, t.link, `${l}: ${t.href}: the name's text is the link's name`);
  }
});
