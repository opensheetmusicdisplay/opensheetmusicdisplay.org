// The names under the home page's logo tiles (src/components/TrustedBy.astro): a name with a dot
// breaks before it ("musicxml" / ".tools"), through a <wbr> that adds no character. On the built
// home page of all ten languages:
// - the musicxml.tools tile's name holds `musicxml<wbr>.tools` (Astro adds its scoped-style attribute to the tag);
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

test('tile names: the name element holds the link\'s whole text, whatever the <wbr>', () => {
  assertFreshBuild();
  for (const l of locales) {
    const all = tiles(sectionOf(home(l)));
    assert.ok(all.length >= 14, `${l}: the tiles were read`);
    for (const t of all) assert.equal(t.name, t.link, `${l}: ${t.href}: the name's text is the link's name`);
  }
});
