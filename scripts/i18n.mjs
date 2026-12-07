#!/usr/bin/env node
/**
 * The translations' bookkeeping (rules: src/i18n/README.md).
 *
 *   npm run i18n:todo -- <lang>          the files <lang> still lacks, in page order; with none
 *                                        left, the language has every translatable page
 *   npm run i18n:stale                   translation files whose English changed since they were
 *                                        made (exit 1 while there are any)
 *   npm run i18n:stamp -- <file>…        records the English source's current version in each
 *                                        file: run it after bringing a translation up to date
 *   npm run i18n:stamp -- <lang>         stamps every file of <lang> that has no stamp yet (new
 *                                        translations); refuses, listing them, while <lang> has
 *                                        stale files, which are stamped one by one after review
 *   node scripts/i18n.mjs generate       writes src/i18n/available.gen.ts (also done by every
 *                                        astro dev, build and check, and before npm test)
 *
 * Every translation file carries the version of its English source it was made from, as a hash
 * (12 hex digits of SHA-256): a `.ts` strings file as `export const sourceHash = '…';`, a Markdown
 * file as `sourceHash: …` in its front matter. A strings file's hash is over the English file's
 * strings (its default export as JSON, so a change to a comment doesn't count); a Markdown file's
 * is over the English fields a translation has (title, navTitle, seoTitle, description; tagline
 * and imageAlt for showcase entries; title, seoTitle, description and imageAlt for blog posts) and
 * the English text. A file the language lacks is not stale:
 * the page is simply English only in that language (`i18n:todo` lists it).
 *
 * tests/i18n-translations.test.mjs fails while `stale()` finds anything.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, otherLanguages, frontMatter, missingFiles, writeAvailable } from '../src/i18n/pages.mjs';

/** The front matter fields a translation of each Markdown collection has (besides sourceHash). */
export const TRANSLATED_FIELDS = {
  docs: ['title', 'navTitle', 'seoTitle', 'description'],
  pages: ['title', 'seoTitle', 'description'],
  showcase: ['tagline', 'imageAlt'],
  blog: ['title', 'seoTitle', 'description', 'imageAlt'],
};

const rel = (p) => path.relative(root, p).split(path.sep).join('/');
const abs = (p) => path.join(root, p);
const list = (dir, ext) =>
  existsSync(abs(dir))
    ? readdirSync(abs(dir))
        .filter((f) => f.endsWith(ext) && !f.startsWith('_'))
        .sort()
        .map((f) => `${dir}/${f}`)
    : [];

/**
 * Every translation file on disk: { file, lang, kind ('strings' | 'docs' | 'pages' | 'showcase' |
 * 'blog'), english } with paths relative to the repository.
 */
export function translationFiles(langs = otherLanguages) {
  const out = [];
  for (const lang of langs) {
    for (const file of list(`src/i18n/${lang}`, '.ts')) out.push({ file, lang, kind: 'strings', english: `src/i18n/en/${path.basename(file)}` });
    for (const file of list(`src/content/docs/${lang}`, '.md')) out.push({ file, lang, kind: 'docs', english: `src/content/docs/${path.basename(file)}` });
    for (const file of list(`src/content/pages/${lang}`, '.md')) out.push({ file, lang, kind: 'pages', english: `src/content/pages/en/${path.basename(file)}` });
    for (const file of list(`src/content/showcase/${lang}`, '.md')) out.push({ file, lang, kind: 'showcase', english: `src/content/showcase/${path.basename(file)}` });
    for (const file of list(`src/content/blog/${lang}`, '.md')) out.push({ file, lang, kind: 'blog', english: `src/content/blog/${path.basename(file)}` });
  }
  return out;
}

const hash = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12);

/** The current version of an English source, for a translation of `kind`. */
export async function sourceHash(kind, english) {
  if (kind === 'strings') {
    const mod = await import(pathToFileURL(abs(english)).href);
    return hash(JSON.stringify(mod.default));
  }
  const { data, body } = frontMatter(readFileSync(abs(english), 'utf8'));
  const fields = Object.fromEntries(TRANSLATED_FIELDS[kind].map((k) => [k, data[k] ?? null]));
  return hash(JSON.stringify(fields) + '\n' + body);
}

const TS_STAMP = /^export const sourceHash = '([0-9a-f]*)';$/m;
const MD_STAMP = /^sourceHash:\s*["']?([0-9a-f]*)["']?\s*$/m;

/** The version a translation file says it was made from, or null. */
export function recordedHash(t) {
  const text = readFileSync(abs(t.file), 'utf8');
  if (t.kind === 'strings') return TS_STAMP.exec(text)?.[1] ?? null;
  const { raw } = frontMatter(text);
  return MD_STAMP.exec(raw)?.[1] ?? null;
}

/**
 * The translation files that need work: `stale` (the English changed since), `unstamped` (no
 * version recorded), `orphan` (no English file of that name).
 */
export async function stale(langs = otherLanguages) {
  const out = { stale: [], unstamped: [], orphan: [] };
  for (const t of translationFiles(langs)) {
    if (!existsSync(abs(t.english))) {
      out.orphan.push(t.file);
      continue;
    }
    const recorded = recordedHash(t);
    if (recorded === null) out.unstamped.push(t.file);
    else if (recorded !== (await sourceHash(t.kind, t.english))) out.stale.push(t.file);
  }
  return out;
}

/** Records the English source's current version in a translation file. */
export async function stamp(t) {
  const h = await sourceHash(t.kind, t.english);
  const text = readFileSync(abs(t.file), 'utf8');
  let next;
  if (t.kind === 'strings') {
    next = TS_STAMP.test(text)
      ? text.replace(TS_STAMP, `export const sourceHash = '${h}';`)
      : `${text.replace(/\s*$/, '')}\n\n/** The version of the English file this translation was made from (npm run i18n:stamp). */\nexport const sourceHash = '${h}';\n`;
  } else {
    const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
    if (!m) throw new Error(`${t.file}: no front matter`);
    const front = MD_STAMP.test(m[1]) ? m[1].replace(MD_STAMP, `sourceHash: ${h}`) : `${m[1]}\nsourceHash: ${h}`;
    next = `---\n${front}\n---${text.slice(m[0].length)}`;
  }
  if (next !== text) writeFileSync(abs(t.file), next);
  return h;
}

async function main([command, ...args]) {
  if (command === 'generate') {
    writeAvailable();
    return 0;
  }
  if (command === 'todo') {
    const lang = args[0];
    if (!otherLanguages.includes(lang)) {
      console.error(`Usage: npm run i18n:todo -- <lang>, one of ${otherLanguages.join(', ')}`);
      return 2;
    }
    const missing = missingFiles(lang);
    for (const f of missing) console.log(f);
    console.error(missing.length ? `${lang}: ${missing.length} files to go` : `${lang}: every translatable page is there`);
    return 0;
  }
  if (command === 'stale') {
    const r = await stale();
    for (const f of r.stale) console.log(`stale      ${f}`);
    for (const f of r.unstamped) console.log(`unstamped  ${f}`);
    for (const f of r.orphan) console.log(`orphan     ${f}  (no English file of this name)`);
    const n = r.stale.length + r.unstamped.length + r.orphan.length;
    console.error(n ? `${n} translation files need work: update each from its English, then npm run i18n:stamp -- <file>` : 'No stale translations.');
    return n ? 1 : 0;
  }
  if (command === 'stamp') {
    if (!args.length) {
      console.error('Usage: npm run i18n:stamp -- <translation file> ... | <language code>');
      return 2;
    }
    const all = translationFiles();
    for (const arg of args) {
      let targets;
      if (otherLanguages.includes(arg)) {
        // A language code stamps only what was never stamped: a stale file's English changed after
        // it was translated, and stamping it without bringing it up to date would hide that.
        const r = await stale([arg]);
        if (r.stale.length) {
          for (const f of r.stale) console.error(`stale  ${f}`);
          console.error(`${arg}: ${r.stale.length} stale files. Update each from its English and stamp it by name (npm run i18n:stamp -- <file>); nothing was stamped.`);
          return 1;
        }
        targets = all.filter((t) => t.lang === arg && r.unstamped.includes(t.file));
        if (!targets.length) {
          console.error(`${arg}: no unstamped files`);
          continue;
        }
      } else targets = all.filter((t) => t.file === rel(path.resolve(arg)));
      if (!targets.length) {
        console.error(`${arg}: not a translation file (src/i18n/<lang>/*.ts, src/content/{docs,pages,showcase,blog}/<lang>/*.md) or language code`);
        return 2;
      }
      for (const t of targets) {
        if (!existsSync(abs(t.english))) {
          console.error(`${t.file}: no English file ${t.english}`);
          return 2;
        }
        console.log(`${t.file}  ${await stamp(t)}`);
      }
    }
    return 0;
  }
  console.error('Usage: node scripts/i18n.mjs todo <lang> | stale | stamp <file>... | stamp <lang> | generate');
  return 2;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeAvailable();
  process.exitCode = await main(process.argv.slice(2));
}
