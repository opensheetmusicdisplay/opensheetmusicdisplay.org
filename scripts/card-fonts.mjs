// Which fonts draw which share card, and what the cards say. Shared by the build step that draws
// the Chinese, Japanese and Korean cards again (scripts/share-cards.mjs), the script that makes their
// fonts (scripts/make-cjk-card-fonts.py, which calls `node scripts/card-fonts.mjs --text`) and the
// test that every card's letters are in its fonts (tests/share-cards.test.mjs).
//
// - Chinese, Japanese and Korean pages: src/assets/fonts/cards/<lang>-title.ttf and <lang>-text.ttf,
//   Poppins and Inter with Noto Sans in that language's glyph forms added.
// - Every other page: the kit draws it with Poppins and Inter as they are (scripts/og-images.mjs).
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readPage, cardPath } from '@phonicscore/astro-kit/lib/og-cards.js';
import { ogImages } from './og-images.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const CJK = ['zh', 'ja', 'ko'];
const PREFIXED = ['de', 'es', 'pt', 'fr', 'it', 'pl', ...CJK];

/** The card fonts of a language, relative to the repository root. */
export function cardFonts(lang) {
  if (CJK.includes(lang)) return { title: `./src/assets/fonts/cards/${lang}-title.ttf`, text: `./src/assets/fonts/cards/${lang}-text.ttf` };
  return { title: ogImages.title.font, text: ogImages.text.font };
}

/**
 * Every share card of a build: the page, its card's path, its language and the card's text (the
 * kit's own reading of the page, lib/og-cards.js).
 * @returns {Promise<{ file: string, card: string, lang: string, page: ReturnType<typeof readPage> }[]>}
 */
export async function builtCards(dist = path.join(root, 'dist')) {
  const files = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html')).sort();
  const seen = new Set();
  const out = [];
  for (const file of files) {
    const page = readPage(await readFile(path.join(dist, file), 'utf8'));
    const card = cardPath(page.image);
    if (!card || seen.has(card)) continue;
    seen.add(card);
    const first = file.split(path.sep)[0];
    out.push({ file, card, lang: PREFIXED.includes(first) ? first : 'en', page });
  }
  return out;
}

/**
 * The code points a TrueType/OpenType font maps to a glyph: its cmap's Unicode subtables, formats
 * 4 (BMP) and 12 (all planes). Read from the file itself, so a check never trusts a list kept
 * beside the font.
 * @param {Buffer} buf
 * @returns {Set<number>}
 */
export function cmap(buf) {
  const tables = buf.readUInt16BE(4);
  let at = -1;
  for (let i = 0; i < tables; i++) {
    const r = 12 + i * 16;
    if (buf.toString('latin1', r, r + 4) === 'cmap') at = buf.readUInt32BE(r + 8);
  }
  if (at < 0) throw new Error('the font has no cmap table');
  const codes = new Set();
  const count = buf.readUInt16BE(at + 2);
  for (let i = 0; i < count; i++) {
    const platform = buf.readUInt16BE(at + 4 + i * 8);
    const encoding = buf.readUInt16BE(at + 6 + i * 8);
    if (!(platform === 0 || (platform === 3 && (encoding === 1 || encoding === 10)))) continue;
    const sub = at + buf.readUInt32BE(at + 8 + i * 8);
    const format = buf.readUInt16BE(sub);
    if (format === 4) {
      const segs = buf.readUInt16BE(sub + 6) / 2;
      const ends = sub + 14;
      const starts = ends + segs * 2 + 2;
      const deltas = starts + segs * 2;
      const ranges = deltas + segs * 2;
      for (let s = 0; s < segs; s++) {
        const end = buf.readUInt16BE(ends + s * 2);
        const start = buf.readUInt16BE(starts + s * 2);
        const delta = buf.readUInt16BE(deltas + s * 2);
        const range = buf.readUInt16BE(ranges + s * 2);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          let glyph;
          if (range === 0) glyph = (c + delta) & 0xffff;
          else {
            glyph = buf.readUInt16BE(ranges + s * 2 + range + (c - start) * 2);
            if (glyph !== 0) glyph = (glyph + delta) & 0xffff;
          }
          if (glyph !== 0) codes.add(c);
        }
      }
    } else if (format === 12) {
      const groups = buf.readUInt32BE(sub + 12);
      for (let g = 0; g < groups; g++) {
        const r = sub + 16 + g * 12;
        const [first, last, glyph] = [buf.readUInt32BE(r), buf.readUInt32BE(r + 4), buf.readUInt32BE(r + 8)];
        for (let c = first; c <= last; c++) if (glyph + (c - first) !== 0) codes.add(c);
      }
    }
  }
  return codes;
}

/** The characters of `text` that `codes` has no glyph for (line breaks and tabs aside). */
export const missingIn = (codes, text) =>
  [...new Set([...text].filter((c) => !/[\t\n\r]/.test(c) && !codes.has(c.codePointAt(0))))];

// `node scripts/card-fonts.mjs --text`: what the Chinese, Japanese and Korean cards of the last
// build say, as JSON by language, for scripts/make-cjk-card-fonts.py.
if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv.includes('--text')) {
  const text = Object.fromEntries(CJK.map((lang) => [lang, '']));
  for (const { lang, page } of await builtCards()) if (CJK.includes(lang)) text[lang] += page.title + page.description;
  if (CJK.some((lang) => !text[lang])) throw new Error('no Chinese, Japanese or Korean cards in dist/: run `npm run build` first');
  process.stdout.write(JSON.stringify(text));
}
