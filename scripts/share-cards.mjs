// The kit draws every page's share card in Poppins and Inter, which have Latin letters only. After
// `astro build` (npm run build), this draws the cards of the Chinese, Japanese and Korean pages again,
// with the kit's own renderer and look, in fonts that add Noto Sans in each language's glyph forms
// (scripts/make-cjk-card-fonts.py). Latin cards stay exactly as the kit drew them.
//
// It warns about a character a card's fonts have no glyph for, on any card; tests/share-cards.test.mjs
// fails on it. After changing a zh, ja or ko title or description: build, run
// `python3 scripts/make-cjk-card-fonts.py`, build again.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createCards } from '@phonicscore/astro-kit/lib/og-cards.js';
import { ogImages } from './og-images.mjs';
import { CJK, builtCards, cardFonts, cmap, missingIn, root } from './card-fonts.mjs';

const dist = path.join(root, 'dist');
const glyphs = new Map();
const codes = async (file) => {
  if (!glyphs.has(file)) glyphs.set(file, cmap(await readFile(path.join(root, file))));
  return glyphs.get(file);
};

const renderers = {};
function cards(lang) {
  const fonts = cardFonts(lang);
  renderers[lang] ??= createCards({
    options: { ...ogImages, title: { ...ogImages.title, font: fonts.title }, text: { ...ogImages.text, font: fonts.text } },
    root: pathToFileURL(root),
    cacheDir: pathToFileURL(path.join(root, 'node_modules/.astro/')),
    siteName: ogImages.siteName.text,
  });
  return renderers[lang];
}

let drawn = 0;
let warned = 0;
for (const { card, lang, page } of await builtCards(dist)) {
  const fonts = cardFonts(lang);
  const missing = [...missingIn(await codes(fonts.title), page.title), ...missingIn(await codes(fonts.text), page.description)];
  if (missing.length) {
    warned++;
    console.warn(`share-cards: ${card} needs ${[...new Set(missing)].join('')}, which its fonts lack; run python3 scripts/make-cjk-card-fonts.py and build again`);
  }
  if (!CJK.includes(lang)) continue; // the kit's card is right as it is
  await writeFile(path.join(dist, card), await (await cards(lang)).render(page));
  drawn++;
}
console.log(`share-cards: ${drawn} Chinese, Japanese and Korean cards drawn again with Noto Sans${warned ? `; ${warned} cards lack glyphs` : ''}`);
