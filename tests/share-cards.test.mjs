// The share cards of the build: every card's letters are in the fonts that draw it, read from each
// font's own character map (cmap), and the Chinese, Japanese and Korean cards in dist/ are the ones
// their fonts draw (scripts/share-cards.mjs ran), not the kit's Latin-only ones with empty boxes.
// A failure names the card and the characters: run `python3 scripts/make-cjk-card-fonts.py` after
// a build, then build again (README, "Languages").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createCards } from '@phonicscore/astro-kit/lib/og-cards.js';
import { assertFreshBuild } from './helpers/worker.mjs';
import { CJK, builtCards, cardFonts, cmap, missingIn, root } from '../scripts/card-fonts.mjs';
import { ogImages } from '../scripts/og-images.mjs';

assertFreshBuild();
const cards = await builtCards();
const fonts = new Map();
const codes = async (file) => {
  if (!fonts.has(file)) fonts.set(file, cmap(await readFile(path.join(root, file))));
  return fonts.get(file);
};

test('the cmap reader finds what a font has and nothing it lacks', async () => {
  const poppins = await codes(ogImages.title.font);
  assert.ok(poppins.has(0x41) && poppins.has(0x142), 'Poppins has A and ł');
  assert.ok(!poppins.has(0x8b5c), 'Poppins has no 譜');
  const ja = await codes(cardFonts('ja').title);
  assert.ok(ja.has(0x8b5c) && ja.has(0x41), 'the Japanese title font has 譜 and A');
});

test('every card of every page has each of its characters in its fonts', async () => {
  assert.ok(cards.length >= 100, `only ${cards.length} cards: is the build complete?`);
  const failures = [];
  for (const { card, lang, page } of cards) {
    const { title, text } = cardFonts(lang);
    const missing = [...missingIn(await codes(title), page.title), ...missingIn(await codes(text), page.description)];
    if (missing.length) failures.push(`${card} (${lang}): ${[...new Set(missing)].join(' ')}`);
  }
  assert.deepEqual(failures, [], `characters without a glyph in the card's font:\n${failures.join('\n')}`);
});

test('every Chinese, Japanese and Korean card is the one its own fonts draw', { timeout: 120_000 }, async () => {
  const dist = path.join(root, 'dist');
  for (const lang of CJK) {
    const own = cards.filter((c) => c.lang === lang);
    assert.ok(own.length >= 6, `${lang}: only ${own.length} cards`);
    const f = cardFonts(lang);
    const renderer = await createCards({
      options: { ...ogImages, title: { ...ogImages.title, font: f.title }, text: { ...ogImages.text, font: f.text } },
      root: pathToFileURL(root),
      cacheDir: pathToFileURL(path.join(root, 'node_modules/.astro/')),
      siteName: ogImages.siteName.text,
    });
    for (const { card, page } of own) {
      const built = await readFile(path.join(dist, card));
      assert.ok(built.equals(await renderer.render(page)), `${card} is not the card ${f.title} and ${f.text} draw: did scripts/share-cards.mjs run after the build?`);
    }
  }
});
