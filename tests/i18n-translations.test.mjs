// Every translation file that exists (src/i18n/<lang>/*.ts, src/content/{docs,pages,showcase,blog}/<lang>/*.md)
// against its English source, by the rules of src/i18n/README.md:
// - it is up to date: made from the English as it is now (scripts/i18n.mjs, `npm run i18n:stale`);
// - a strings file has exactly the English shape: the same keys, arrays of the same length (plural
//   forms are the language's own), and every string in it is checked against the English string
//   of the same key;
// - code is code: fenced code blocks (in order), inline code, <osmd-sample> lines and <code> in
//   strings are exactly the English ones (inline code in any order: languages order a sentence
//   their own way);
// - the same links, in any order (the build puts the language in front of the site's own):
//   Markdown links, href, <autolinks> and bare addresses; and the same headings in the same order
//   and at the same levels, so every #anchor of the English page exists in the translation
//   (src/i18n/content.ts gives each heading its English id);
// - variables in braces intact: the same {names} in every string, plural forms included, and the
//   same {dotted.names} in Markdown prose;
// - no em or en dash (so no "——" in Chinese and Japanese either);
// - `seoTitle` at most 41 and `description` at most 170 characters, CJK characters counting double
//   (and the English sources within the same lengths: every guide, page and showcase entry, and a
//   blog post once it has a translation); a showcase entry's `tagline` 5 to 140 characters, the
//   limits of src/content.config.ts;
// - never a name we keep off this site, as a whole word (the list is not in the repository:
//   tests/helpers/off-site-names.mjs; one test of its own, which skips without the list, or fails
//   where OFF_SITE_NAMES_REQUIRED is true);
// - no "fork" for the patched VexFlow: the word (フォーク, 포크, 分叉, …) appears only where the
//   English string or text of the same key says "fork"; "分支" beside VexFlow, which also means
//   "branch", only where it says "fork" or "branch";
// - no claim that OSMD turns audio into sheet music: words for transcribing, and sentences in which
//   audio is converted into notation, appear only where the English string or text has such a
//   sentence too (where it says what OSMD does not do). TRANSCRIBE and AUDIO_CLAIMS below, per
//   language. A regular expression is a net, not a proof: it catches the usual phrasings, and a
//   reviewer who reads the language still reads every translation.
// Plus: the suite fails when it finds no translation file at all, src/i18n/pages.mjs and
// src/i18n/locales.ts list the same languages, and `i18n:todo` names the files of a language that
// has nothing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, languages, missingFiles, frontMatter } from '../src/i18n/pages.mjs';
import { translationFiles, stale, TRANSLATED_FIELDS } from '../scripts/i18n.mjs';
import { locales } from '../src/i18n/locales.ts';
import { offSiteNames, findOffSiteNames, redactOffSiteNames, quoteAround, skipWithoutList, assertListSupplied } from './helpers/off-site-names.mjs';

const abs = (p) => path.join(root, p);
const files = translationFiles();
const CJK = /[ᄀ-ᇿ⺀-鿿가-힯豈-﫿＀-￯]/gu;
/** Length as the README counts it: a CJK character counts twice. */
const width = (s) => [...s].length + (s.match(CJK)?.length ?? 0);
const MAX = { seoTitle: 41, description: 170 };

// ---- Words a translation may not add -----------------------------------------------------------

/** Words for transcribing audio into notation, in every language. */
const TRANSCRIBE = /transcri|transkri|trascri|transkryp|转录|轉錄|转谱|扒谱|採譜|耳コピ|書き起こ|채보/i;

/**
 * Sentences in which audio is converted into notation, per language. An entry is a pattern, or a
 * pair [converting verb, pattern] that must both match the same sentence. The patterns keep the
 * direction (audio first, then "into notes"; or notes "from" audio), so playback turning notes
 * into sound is not caught. English applies to every language as well.
 */
const AUDIO = String.raw`(?:audio|recordings?|sound files?|mp3s?|wavs?)`;
const AUDIO_CLAIMS = {
  en: [
    /\baudio[- ]to[- ](?:sheet[- ]music|notation|notes?|scores?|musicxml|midi)\b/i,
    [/\b(?:convert|turn|transform|change|translate|transcode)/i, new RegExp(String.raw`\b${AUDIO}\b.{0,40}\b(?:to|into)\b.{0,15}\b(?:sheet music|notation|notes|scores?|musicxml)\b`, 'i')],
    [/\b(?:generate|create|make|produce|extract|get|derive|write|build)/i, new RegExp(String.raw`\b(?:sheet music|notation|notes|scores?|musicxml)\b.{0,30}\bfrom\b.{0,20}\b${AUDIO}`, 'i')],
  ],
  de: [
    /\baudio-?zu-?noten/i,
    [/(?:wandel|wandl|konvertier|überführ|übertr[aä]g|überset|mach|umsetz|setz)/i, /(?:audio\w*|aufnahme\w*|tonaufnahme\w*|mp3|wav)\b.{0,40}\b(?:in|zu)\s+(?:\w+\s+)?(?:noten|notenschrift|notation|partitur\w*|notenbl[aä]tt\w*|musicxml)\b/i],
    [/(?:erzeug|erstell|gewinn|generier|extrahier|mach|schreib|hol)/i, /(?:noten|notenschrift|notation|partitur\w*|musicxml)\b.{0,30}\baus\s+(?:\w+\s+){0,2}(?:audio\w*|aufnahme\w*|tonaufnahme\w*|mp3|wav)/i],
    [/(?:erzeug|erstell|gewinn|generier|extrahier|mach|schreib|hol)/i, /\baus\s+(?:\w+\s+)?(?:audio\w*|aufnahme\w*|tonaufnahme\w*|mp3|wav)\b.{0,30}\b(?:noten|notenschrift|notation|partitur\w*|musicxml)\b/i],
  ],
  es: [
    /\bde\s+audio\s+a\s+(?:partituras?|notaci[oó]n|notas)\b/i,
    [/(?:convi?e?rt|transform|pas[aeo]|gener|cre[ae]|obt[ei]en|extra[eiy]|saca|hace|escrib)/i, /\b(?:audios?|grabaci[oó]n|grabaciones|mp3|wav)\b.{0,40}\b(?:en|a)\s+(?:una?\s+|la\s+|las\s+|los\s+)?(?:partituras?|notaci[oó]n|notas|musicxml)\b/i],
    [/(?:convi?e?rt|transform|gener|cre[ae]|obt[ei]en|extra[eiy]|saca|hace|escrib)/i, /\b(?:partituras?|notaci[oó]n|notas|musicxml)\b.{0,30}\b(?:de|desde|a partir de)\s+(?:\S+\s+)?(?:audios?|grabaci[oó]n|grabaciones|mp3|wav)\b/i],
  ],
  pt: [
    [/(?:conver[ts]|transform|ger[aeo]|cri[ao]|obt[eé]m|obter|extra[ií]|tira|faz|escrev|passa)/i, /(?:áudios?|audio|grava[cç][aã]o|grava[cç][oõ]es|mp3|wav).{0,40}\b(?:em|para)\s+(?:uma?\s+|a\s+|as\s+|os\s+)?(?:partituras?|nota[cç][aã]o|notas|musicxml)\b/i],
    [/(?:conver[ts]|transform|ger[aeo]|cri[ao]|obt[eé]m|obter|extra[ií]|tira|faz|escrev)/i, /\b(?:partituras?|nota[cç][aã]o|notas|musicxml)\b.{0,30}\b(?:de|a partir de|do|da|dos|das)\s+(?:\S+\s+)?(?:áudio|audio|grava[cç])/i],
  ],
  fr: [
    [/(?:convert|transform|g[ée]n[èée]r|cr[ée]|obten|obtien|extrai|tir|fai|écri|passe)/i, /\b(?:audios?|enregistrements?|mp3|wav)\b.{0,40}\b(?:en|vers)\s+(?:une?\s+|la\s+|des\s+)?(?:partitions?|notation|notes|musicxml)\b/i],
    [/(?:convert|transform|g[ée]n[èée]r|cr[ée]|obten|obtien|extrai|tir|fai|écri)/i, /\b(?:partitions?|notation|notes|musicxml)\b.{0,30}(?:à partir d['’]|depuis|d['’]|de|du|des)\s*(?:un\s+|une\s+|vos\s+|votre\s+|l['’]\s*)?(?:audio|enregistrement)/i],
  ],
  it: [
    [/(?:conver[ts]|trasform|gener|cre[ao]|ottien|ottene|estra|ricav|scriv|fa\b|pass)/i, /\b(?:audio|registrazion[ei]|mp3|wav)\b.{0,40}\b(?:in|a)\s+(?:uno?\s+|una\s+|la\s+|le\s+|gli\s+)?(?:spartit[oi]|notazione|note|musicxml)\b/i],
    [/(?:conver[ts]|trasform|gener|cre[ao]|ottien|ottene|estra|ricav|scriv|fa\b)/i, /\b(?:spartit[oi]|notazione|note|musicxml)\b.{0,30}\b(?:da|dall['’]|dalla|dalle|dai|a partire da)\s*(?:\S+\s+)?(?:audio|registrazion)/i],
  ],
  pl: [
    [/(?:konwert|przekszta|zamieni|zmieni|przetw|generuj|wygeneruj|tworz|utworz|wyodręb|uzysk|robi|zrobi|zapis)/i, /(?:audio|nagra[nń]\S*|dźwięk\S*|mp3|wav).{0,40}\b(?:na|w)\s+(?:nuty|zapis nutowy|partytur\S*|notacj\S*|musicxml)/i],
    [/(?:konwert|przekszta|zamieni|zmieni|przetw|generuj|wygeneruj|tworz|utworz|wyodręb|uzysk|robi|zrobi|zapis)/i, /(?:nuty|nut|zapis\S*\s+nutow\S*|partytur\S*|notacj\S*|musicxml).{0,30}\bz\s+(?:\S+\s+)?(?:audio|nagra|plik\S*\s+audio|dźwięk)/i],
  ],
  zh: [
    /(?:音频|音頻|录音|錄音|音乐文件|音樂檔|声音|聲音|mp3|wav).{0,12}(?:转换|轉換|转成|轉成|转为|轉為|变成|變成|生成|识别|識別|转|轉).{0,8}(?:乐谱|樂譜|曲谱|曲譜|五线谱|五線譜|简谱|簡譜|谱|譜|音符|musicxml)/i,
    /(?:从|從|根据|根據)(?:音频|音頻|录音|錄音|声音|聲音|mp3|wav).{0,12}(?:生成|提取|识别|識別|得到|创建|創建|制作|製作|写出|寫出).{0,8}(?:乐谱|樂譜|曲谱|曲譜|谱|譜|音符|musicxml)/i,
  ],
  ja: [/(?:音声|オーディオ|録音|音源|音楽ファイル|mp3|wav).{0,12}(?:を|から).{0,12}(?:楽譜|譜面|音符|musicxml).{0,6}(?:に変換|へ変換|に変え|を生成|を作成|を作る|に起こ|化)/i],
  ko: [/(?:오디오|녹음|음원|음성|소리|mp3|wav).{0,12}(?:을|를|에서|으로부터|로부터|으로|로)?.{0,10}(?:악보|음표|musicxml).{0,6}(?:로|으로)?\s*(?:변환|생성|만들|만드|바꾸|바꿔|추출|옮기|옮겨)/i],
};
const sentences = (text) => text.split(/(?<=[.!?。！？])\s*|\n+/);
/** The first sentence of `text` that says audio becomes notation (English and `lang` patterns), or null. */
function audioClaim(text, lang) {
  const rules = [...AUDIO_CLAIMS.en, ...(lang === 'en' ? [] : (AUDIO_CLAIMS[lang] ?? []))];
  for (const s of sentences(text)) {
    for (const rule of rules) {
      if (Array.isArray(rule) ? rule[0].test(s) && rule[1].test(s) : rule.test(s)) return s.trim();
    }
  }
  return null;
}
/** True where an English text itself talks about audio and notation (to say what OSMD doesn't do). */
const englishMentions = (en) => TRANSCRIBE.test(en) || audioClaim(en, 'en') !== null;

/** The words every problem about the list of names we keep off this site carries; it never quotes the text. */
const OFF_SITE = 'a name we keep off this site';
const isOffSite = (problem) => problem.includes(OFF_SITE);

/** "fork" in any language. */
const FORK = /fork|フォーク|포크|分叉|bifurca|abspaltung|rozwidl/i;
/** 分支 beside VexFlow: "fork" or "branch" (a git branch), so it is fine where the English says either. */
const BRANCH_BY_VEXFLOW = /VexFlow.{0,12}分支|分支.{0,12}VexFlow/i;

/**
 * What a translated text (a string, a front matter field or a page's prose) may not add to the
 * English text of the same key: problems as messages, none for a clean text. `list` is the list of
 * names we keep off this site (the live one, or a test's own made-up list).
 */
function addedClaims(en, tr, lang, list) {
  const out = [];
  if (!englishMentions(en)) {
    if (TRANSCRIBE.test(tr)) out.push(`a word for transcribing where the English has none: ${tr.match(TRANSCRIBE)[0]}`);
    const claim = audioClaim(tr, lang);
    if (claim) out.push(`says audio becomes sheet music: ${claim}`);
  }
  if (!/fork/i.test(en)) {
    const fork = tr.match(FORK) ?? (/\bbranch/i.test(en) ? null : tr.match(BRANCH_BY_VEXFLOW));
    if (fork) out.push(`"fork" where the English has none (VexFlow is "patched VexFlow 1.2.93"): ${fork[0]}`);
  }
  // The quote is cut from the redacted text, so it never ends inside a name of the list.
  if (/[–—]/.test(tr)) out.push(`an em or en dash: ${quoteAround(tr, /[–—]/, 30, list)}`);
  for (const hit of findOffSiteNames(tr, ['word'], list)) out.push(`${OFF_SITE} (item ${hit.item} of the list) at character ${hit.index}`);
  return out;
}

// ---- Markdown ----------------------------------------------------------------------------------

/** The parts of a Markdown body that must stay as they are, and the rest as text. */
function parseMarkdown(body) {
  const fences = [];
  const rest = body.replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, (block) => {
    fences.push(block);
    return '\n';
  });
  const noComments = rest.replace(/<!--[\s\S]*?-->/g, ' ');
  const inline = [...noComments.matchAll(/`[^`\n]+`/g)].map((m) => m[0]);
  const samples = [...noComments.matchAll(/<osmd-sample\b[^>]*><\/osmd-sample>/g)].map((m) => m[0]);
  const prose = noComments.replace(/`[^`\n]+`/g, ' ');
  const AUTOLINK = /<(https?:\/\/[^>\s]+)>/g;
  const BARE = /\bhttps?:\/\/[^\s<>()"'\]]*[^\s<>()"'\].,;:!?]/g;
  const withoutTargets = prose.replace(/\]\([^)\s]+\)/g, ']').replace(/\bhref="[^"]+"/g, '');
  const links = [
    ...[...prose.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]),
    ...[...prose.matchAll(/\bhref="([^"]+)"/g)].map((m) => m[1]),
    ...[...withoutTargets.matchAll(AUTOLINK)].map((m) => m[1]),
    ...[...withoutTargets.replace(AUTOLINK, ' ').matchAll(BARE)].map((m) => m[0]),
  ];
  const headings = [...noComments.matchAll(/^(#{1,6})\s/gm)].map((m) => m[1].length);
  const text = withoutTargets.replace(AUTOLINK, ' ').replace(BARE, ' ');
  const proseVars = [...text.matchAll(/\{([a-z][\w]*(?:\.\w+)+)\}/gi)].map((m) => m[1]).sort();
  return { fences, inline, samples, links, headings, text, proseVars };
}

const sorted = (list) => [...list].sort();

/** A link as the translation may write it: the site's own with the language in front is the same link. */
const unprefixed = (href, lang) => (href.startsWith(`/${lang}/`) ? href.slice(lang.length + 1) : href);

/** Everything wrong with a translated Markdown file against its English one, as messages. */
function markdownProblems(enText, trText, kind, lang, list = offSiteNames) {
  const out = [];
  const check = (ok, message) => ok || out.push(message);
  const en = frontMatter(enText);
  const tr = frontMatter(trText);
  const a = parseMarkdown(en.body);
  const b = parseMarkdown(tr.body);
  check(JSON.stringify(b.fences) === JSON.stringify(a.fences), 'code blocks exactly as in English');
  check(JSON.stringify(sorted(b.inline)) === JSON.stringify(sorted(a.inline)), 'inline code exactly as in English');
  check(JSON.stringify(b.samples) === JSON.stringify(a.samples), '<osmd-sample> lines as in English, in the same order');
  check(JSON.stringify(sorted(b.links.map((h) => unprefixed(h, lang)))) === JSON.stringify(sorted(a.links)), `the same links (the build adds the language): English ${JSON.stringify(sorted(a.links))}, translation ${JSON.stringify(sorted(b.links))}`);
  check(JSON.stringify(b.headings) === JSON.stringify(a.headings), 'the same headings at the same levels, so the English #anchors work');
  check(JSON.stringify(b.proseVars) === JSON.stringify(a.proseVars), `variables in the text: ${a.proseVars.join(', ') || '(none)'}`);
  const allowed = new Set([...TRANSLATED_FIELDS[kind], 'sourceHash']);
  for (const key of Object.keys(tr.data)) check(allowed.has(key), `front matter: ${key} comes from the English file, not the translation`);
  for (const key of TRANSLATED_FIELDS[kind]) {
    if (en.data[key] !== undefined) check(tr.data[key] !== undefined, `front matter: ${key} is missing`);
    if (tr.data[key] === undefined) continue;
    if (typeof tr.data[key] !== 'string') {
      out.push(`front matter: ${key} is not text`);
      continue;
    }
    if (typeof en.data[key] === 'string') check(JSON.stringify(vars(tr.data[key])) === JSON.stringify(vars(en.data[key])), `${key}: variables`);
    for (const p of addedClaims(String(en.data[key] ?? ''), tr.data[key], lang, list)) out.push(`${key}: ${p}`);
  }
  // A page without seoTitle uses its title in the <title>.
  const title = typeof tr.data.seoTitle === 'string' ? ['seoTitle', tr.data.seoTitle] : typeof tr.data.title === 'string' ? ['title (the <title> without a seoTitle)', tr.data.title] : null;
  if (title) check(width(title[1]) <= MAX.seoTitle, `${title[0]} is ${width(title[1])} long (at most ${MAX.seoTitle}): ${title[1]}`);
  if (typeof tr.data.description === 'string') check(width(tr.data.description) <= MAX.description, `description is ${width(tr.data.description)} long (at most ${MAX.description})`);
  for (const p of addedClaims(a.text, b.text, lang, list)) out.push(`text: ${p}`);
  return out;
}

// ---- Strings files -----------------------------------------------------------------------------

const PLURAL_KEYS = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);
const isPlural = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'other' in v && Object.keys(v).every((k) => PLURAL_KEYS.has(k));

/** Every string leaf of a strings file, with its key path. */
function leaves(value, at = '') {
  if (typeof value === 'string') return [[at, value]];
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => leaves(v, at ? `${at}.${k}` : k));
  return [];
}
const vars = (s) => [...s.matchAll(/\{([\w.]+)\}/g)].map((m) => m[1]).sort();
const codeIn = (s) => [...s.matchAll(/<code>([\s\S]*?)<\/code>/g)].map((m) => m[1]);
const HREF = /\bhref=\\?"([^"\\]+)\\?"/g;
const hrefsIn = (s) => [...s.matchAll(HREF)].map((m) => m[1]);
const typeOf = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : isPlural(v) ? 'plural forms' : typeof v);

/**
 * Pairs every string of a translation with the English string of the same key, and lists where
 * the translation's shape differs from the English (a key missing or added, an array of another
 * length, another type). Plural forms are the language's own: each pairs with the English `other`.
 */
function walk(english, translated, at = '', out = { pairs: [], shape: [] }) {
  const where = at || '(top)';
  if (typeof english === 'string') {
    if (typeof translated === 'string') out.pairs.push([at, english, translated]);
    else out.shape.push(`${where}: text in English, ${typeOf(translated)} in the translation`);
  } else if (isPlural(english)) {
    if (isPlural(translated)) for (const [form, text] of Object.entries(translated)) {
      if (typeof text === 'string') out.pairs.push([`${at}.${form}`, english.other, text]);
      else out.shape.push(`${at}.${form}: not text`);
    }
    else if (typeof translated === 'string') out.pairs.push([at, english.other, translated]); // a language without plural forms
    else out.shape.push(`${where}: plural forms in English, ${typeOf(translated)} in the translation`);
  } else if (Array.isArray(english)) {
    if (!Array.isArray(translated)) out.shape.push(`${where}: a list in English, ${typeOf(translated)} in the translation`);
    else {
      if (translated.length !== english.length) out.shape.push(`${where}: ${english.length} items in English, ${translated.length} in the translation`);
      english.forEach((v, i) => i < translated.length && walk(v, translated[i], `${at}[${i}]`, out));
    }
  } else if (english && typeof english === 'object') {
    if (!translated || typeof translated !== 'object' || Array.isArray(translated)) out.shape.push(`${where}: an object in English, ${typeOf(translated)} in the translation`);
    else {
      for (const k of Object.keys(english)) {
        if (!(k in translated)) out.shape.push(`${at ? `${at}.` : ''}${k}: missing`);
        else walk(english[k], translated[k], at ? `${at}.${k}` : k, out);
      }
      for (const k of Object.keys(translated)) if (!(k in english)) out.shape.push(`${at ? `${at}.` : ''}${k}: not in the English file`);
    }
  } else if (english !== translated) out.shape.push(`${where}: ${JSON.stringify(english)} in English, ${JSON.stringify(translated)} in the translation`);
  return out;
}

/** Everything wrong with a translated strings file against its English one, as messages. */
function stringsProblems(english, translated, lang, list = offSiteNames) {
  const { pairs, shape } = walk(english, translated);
  const out = shape.map((s) => `shape: ${s}`);
  for (const [at, en, tr] of pairs) {
    const check = (ok, message) => ok || out.push(`${at}: ${message}`);
    check(JSON.stringify(vars(tr)) === JSON.stringify(vars(en)), `variables ${vars(en).join(', ') || '(none)'}`);
    check(JSON.stringify(codeIn(tr)) === JSON.stringify(codeIn(en)), '<code> as in English');
    check(JSON.stringify(sorted(hrefsIn(tr).map((h) => unprefixed(h, lang)))) === JSON.stringify(sorted(hrefsIn(en))), 'the same links');
    const prose = (s) => s.replace(/<code>[\s\S]*?<\/code>/g, ' ').replace(HREF, ' ');
    for (const p of addedClaims(prose(en), prose(tr), lang, list)) out.push(`${at}: ${p}`);
    const key = at.split('.').pop();
    if (key in MAX) check(width(tr) <= MAX[key], `${width(tr)} long (at most ${MAX[key]}, CJK counting double): ${tr}`);
  }
  return out;
}

/** The two checks under other names, for the planted test, which passes its own made-up list. */
const stringsProblemsWith = stringsProblems;
const markdownProblemsWith = markdownProblems;

// ---- The tests ---------------------------------------------------------------------------------

test('i18n: the checks below found translation files to check', () => {
  // A path or pattern that matches nothing would otherwise pass every check by checking nothing.
  assert.ok(files.length > 0, 'no translation files found');
  assert.ok(files.some((t) => t.kind === 'strings'), 'no translated strings files found');
  assert.ok(files.some((t) => t.kind !== 'strings'), 'no translated Markdown files found');
});

test('i18n: pages.mjs and locales.ts list the same languages', () => {
  assert.deepEqual(languages, [...locales]);
});

test('i18n: no stale, unstamped or orphaned translation', async () => {
  const r = await stale();
  assert.deepEqual(r.stale, [], `English changed since these were made: update them, then npm run i18n:stamp -- <file>`);
  assert.deepEqual(r.unstamped, [], `no sourceHash: npm run i18n:stamp -- <file> once the translation matches its English`);
  assert.deepEqual(r.orphan, [], 'translations without an English file of the same name');
});

test('i18n: the English sources keep the lengths a translation must keep', async () => {
  for (const f of readdirSync(abs('src/i18n/en')).filter((f) => f.endsWith('.ts'))) {
    const english = (await import(pathToFileURL(abs(`src/i18n/en/${f}`)).href)).default;
    for (const [at, value] of leaves(english)) {
      const key = at.split('.').pop();
      if (key in MAX) assert.ok(width(value) <= MAX[key], `src/i18n/en/${f} ${at} is ${width(value)} long (at most ${MAX[key]}): ${value}`);
    }
  }
  const sources = ['src/content/docs', 'src/content/pages/en', 'src/content/showcase'].flatMap((dir) =>
    readdirSync(abs(dir)).filter((f) => f.endsWith('.md')).map((f) => `${dir}/${f}`)
  );
  // A blog post once it has a translation: most WordPress headlines are longer, and those posts stay English.
  sources.push(...new Set(files.filter((t) => t.kind === 'blog').map((t) => t.english)));
  for (const file of sources) {
    const { data } = frontMatter(readFileSync(abs(file), 'utf8'));
    const title = data.seoTitle ?? data.title;
    if (typeof title === 'string') assert.ok(width(title) <= MAX.seoTitle, `${file}: seoTitle (or title) is ${width(title)} long (at most ${MAX.seoTitle}): ${title}`);
    if (typeof data.description === 'string') assert.ok(width(data.description) <= MAX.description, `${file}: description is ${width(data.description)} long (at most ${MAX.description}): ${data.description}`);
  }
});

test('i18n: a translated showcase tagline is 5 to 140 characters long, as src/content.config.ts allows', () => {
  // The schema counts as JavaScript does (string length); `astro check` would say so only late.
  const showcase = files.filter((t) => t.kind === 'showcase');
  assert.ok(showcase.length > 0, 'no translated showcase entries found');
  const problems = [];
  for (const t of showcase) {
    const { tagline } = frontMatter(readFileSync(abs(t.file), 'utf8')).data;
    if (typeof tagline !== 'string') problems.push(`${t.file}: tagline is missing or not text`);
    else if (tagline.length < 5 || tagline.length > 140) problems.push(`${t.file}: tagline is ${tagline.length} characters long (5 to 140)`);
  }
  assert.deepEqual(problems, []);
});

test('i18n: planted breaches are caught, in every language', () => {
  const claims = {
    en: ['OSMD converts your audio recordings into sheet music.', 'Generate sheet music from audio in seconds.', 'An audio-to-sheet-music converter.'],
    de: ['OSMD wandelt deine Audiodateien in Noten um.', 'Erzeuge Noten aus deiner Aufnahme.', 'Aus deiner Aufnahme macht OSMD Noten.'],
    es: ['OSMD convierte tus grabaciones en partituras.', 'Genera partituras a partir de audio.'],
    pt: ['O OSMD converte o seu áudio em partituras.', 'Gere partituras a partir de gravações.'],
    fr: ['OSMD transforme vos enregistrements en partitions.', 'Générez des partitions à partir d’un enregistrement.'],
    it: ['OSMD trasforma le tue registrazioni in spartiti.', 'Genera spartiti dall’audio.'],
    pl: ['OSMD zamienia nagrania na nuty.', 'Wygeneruj nuty z nagrania.'],
    zh: ['OSMD 可以把音频转换成乐谱。', '从录音生成乐谱。'],
    ja: ['OSMDは音声を楽譜に変換します。', '録音から楽譜を生成できます。'],
    ko: ['OSMD는 오디오를 악보로 변환합니다.', '녹음에서 악보를 만들 수 있습니다.'],
  };
  const fine = {
    en: ['OSMD turns MusicXML into sheet music.', 'The player turns the notes into audio.'],
    de: ['OSMD wandelt MusicXML in Noten um.', 'Die Wiedergabe macht aus den Noten Audio.'],
    es: ['OSMD convierte MusicXML en partituras.', 'La reproducción convierte las notas en audio.'],
    pt: ['O OSMD transforma MusicXML em partituras.', 'A reprodução transforma as notas em áudio.'],
    fr: ['OSMD transforme le MusicXML en partitions.', 'La lecture transforme les notes en audio.'],
    it: ['OSMD trasforma MusicXML in spartiti.', 'La riproduzione trasforma le note in audio.'],
    pl: ['OSMD zamienia MusicXML na nuty.', 'Odtwarzanie zamienia nuty na dźwięk.'],
    zh: ['OSMD 把 MusicXML 转换成乐谱。', '播放器把乐谱转换成音频。'],
    ja: ['OSMDはMusicXMLを楽譜に変換します。', 'プレーヤーは楽譜を音声に変換します。'],
    ko: ['OSMD는 MusicXML을 악보로 변환합니다.', '플레이어는 악보를 오디오로 변환합니다.'],
  };
  assert.deepEqual(Object.keys(claims).sort(), [...languages].sort(), 'a planted claim for every language');
  for (const [lang, list] of Object.entries(claims)) {
    for (const s of list) assert.ok(audioClaim(s, lang), `${lang}: not caught: ${s}`);
    for (const s of fine[lang]) assert.equal(audioClaim(s, lang), null, `${lang}: caught, but fine: ${s}`);
  }

  // This test brings its own made-up list of off-site names, so a live list never decides it
  // (an item such as a host name in the fixtures would otherwise turn it red).
  const LIST = ['zorblat.example'];
  const stringsProblems = (en, tr, lang) => stringsProblemsWith(en, tr, lang, LIST);
  const markdownProblems = (en, tr, kind, lang) => markdownProblemsWith(en, tr, kind, lang, LIST);

  // In a strings file: an audio claim, "fork", a dash, a key too many, a list too short, a name of the list.
  const english = { a: 'OSMD renders MusicXML with a patched VexFlow 1.2.93.', b: ['one', 'two'], c: 'Open your own fork on GitHub.', d: { other: '{n} stars' } };
  const good = { a: 'OSMD rendert MusicXML mit einem gepatchten VexFlow 1.2.93.', b: ['eins', 'zwei'], c: 'Leg auf GitHub deinen eigenen Fork an.', d: { one: '{n} Stern', other: '{n} Sterne' } };
  assert.deepEqual(stringsProblems(english, good, 'de'), []);
  const caught = (translated, lang, pattern) => assert.ok(stringsProblems(english, translated, lang).some((p) => pattern.test(p)), `${lang}: ${JSON.stringify(translated)} not caught (${pattern})`);
  caught({ ...good, a: 'OSMD wandelt deine Audiodateien in Noten um.' }, 'de', /audio becomes sheet music/);
  caught({ ...good, a: 'OSMD rendert MusicXML mit einem VexFlow-Fork.' }, 'de', /"fork"/);
  caught({ ...good, a: 'OSMD はフォークした VexFlow で描画します。' }, 'ja', /"fork"/);
  caught({ ...good, a: 'OSMD는 포크한 VexFlow로 렌더링합니다.' }, 'ko', /"fork"/);
  caught({ ...good, a: 'OSMD 使用 VexFlow 的分叉渲染。' }, 'zh', /"fork"/);
  caught({ ...good, a: 'OSMD 使用 VexFlow 分支渲染。' }, 'zh', /"fork"/);
  // 分支 is also "branch": fine beside VexFlow where the English of the same key says "branch".
  const branch = { ...english, a: 'A branch on VexFlow 4 shows how far that goes.' };
  assert.deepEqual(stringsProblems(branch, { ...good, a: 'VexFlow 4 上的一个分支可以说明这项工作有多大。' }, 'zh'), []);
  assert.ok(stringsProblems(branch, { ...good, a: 'OSMD 使用 VexFlow 的分叉渲染。' }, 'zh').some((p) => /"fork"/.test(p)), 'zh: 分叉 is "fork" even where the English says "branch"');
  caught({ ...good, a: 'OSMD rendert MusicXML – mit VexFlow.' }, 'de', /dash/);
  caught({ ...good, extra: 'mehr' }, 'de', /extra: not in the English file/);
  caught({ ...good, b: ['eins'] }, 'de', /b: 2 items in English, 1/);
  caught({ ...good, b: ['eins', 'zwei', 'drei'] }, 'de', /b: 2 items in English, 3/);
  caught({ ...good, b: ['eins', 'Wir transkribieren deine Aufnahme.'] }, 'de', /transcribing/);
  caught({ a: good.a, b: good.b, d: good.d }, 'de', /c: missing/);
  caught({ ...good, d: { one: '{n} Stern', other: '{count} Sterne' } }, 'de', /variables/);
  caught({ ...good, a: 'Zorblat rendert MusicXML mit einem gepatchten VexFlow 1.2.93.' }, 'de', /a name we keep off this site \(item 1 of the list\) at character 0/);
  // A dash quote next to a name is cut from the redacted text: no piece of the name is left.
  const near = stringsProblems(english, { ...good, a: `– ${'y'.repeat(25)}zorblat.example` }, 'de').find((p) => /dash/.test(p));
  assert.ok(near && !/zorb|blat/i.test(near), `the dash quote keeps part of a name: ${near}`);

  // In a Markdown file: the same, plus links and prose variables, front matter read as YAML.
  const en = '---\ntitle: Getting started\ndescription: >-\n  Render MusicXML with a patched VexFlow 1.2.93,\n  see <https://example.com/a>.\n---\nPin `x@{osmd.latest}` or {osmd.latest}, see <https://example.com/a> and https://example.com/b.\n';
  const de = '---\ntitle: Erste Schritte\ndescription: >-\n  MusicXML mit einem gepatchten VexFlow 1.2.93 anzeigen,\n  siehe <https://example.com/a>.\nsourceHash: 0\n---\nLeg `x@{osmd.latest}` oder {osmd.latest} fest, siehe <https://example.com/a> und https://example.com/b.\n';
  assert.deepEqual(markdownProblems(en, de, 'docs', 'de'), []);
  const mdCaught = (translated, pattern) => assert.ok(markdownProblems(en, translated, 'docs', 'de').some((p) => pattern.test(p)), `not caught (${pattern}): ${translated}`);
  mdCaught(de.replace('mit einem gepatchten VexFlow 1.2.93', 'mit einem VexFlow-Fork'), /description: "fork"/);
  mdCaught(de.replace('MusicXML mit einem', 'Audiodateien wandelt OSMD in Noten um, mit einem'), /description: says audio/);
  mdCaught(de.replace(' und https://example.com/b', ''), /the same links/);
  mdCaught(de.replace('<https://example.com/a> und', 'https://example.com/c und'), /the same links/);
  mdCaught(de.replace('oder {osmd.latest}', 'oder 1.9'), /variables in the text/);
  mdCaught(de.replace('fest, siehe', 'fest. OSMD wandelt deine Audiodateien in Noten um. Siehe'), /text: says audio/);
  mdCaught(de.replace('title: Erste Schritte', 'title: "Erste # Schritte, ein sehr langer Titel für den Test"'), /title.*long/);

  // A translated blog post: its words only. The dates, the picture and the guid (which the feed's
  // readers go by) come from the English post.
  const post = '---\ntitle: "New site: off WordPress"\nseoTitle: New site\ndate: 2026-12-03T13:00:00Z\ndescription: Why we moved.\nimage: "/media/a.png"\nimageAlt: The new home page.\nguid: "https://opensheetmusicdisplay.org/blog/new-site/"\n---\nSee [the docs](/docs/) and `AGENTS.md`.\n';
  const postDe = '---\ntitle: "Neue Website: weg von WordPress"\nseoTitle: Neue Website\ndescription: Warum wir umgezogen sind.\nimageAlt: Die neue Startseite.\nsourceHash: 0\n---\nSiehe [die Doku](/de/docs/) und `AGENTS.md`.\n';
  assert.deepEqual(markdownProblems(post, postDe, 'blog', 'de'), []);
  const postCaught = (translated, pattern) => assert.ok(markdownProblems(post, translated, 'blog', 'de').some((p) => pattern.test(p)), `not caught (${pattern}): ${translated}`);
  postCaught(postDe.replace('sourceHash: 0', 'sourceHash: 0\nguid: "https://opensheetmusicdisplay.org/de/blog/new-site/"'), /front matter: guid comes from the English file/);
  postCaught(postDe.replace('sourceHash: 0', 'sourceHash: 0\ndate: 2026-12-07T09:00:00Z'), /front matter: date comes from the English file/);
  postCaught(postDe.replace('imageAlt: Die neue Startseite.\n', ''), /front matter: imageAlt is missing/);
  postCaught(postDe.replace('seoTitle: Neue Website\n', ''), /front matter: seoTitle is missing/);
  postCaught(postDe.replace('(/de/docs/)', '(/de/docs/faq/)'), /the same links/);
  postCaught(postDe.replace('`AGENTS.md`', 'AGENTS.md'), /inline code/);
});

test('i18n: i18n:todo names every file of a language with nothing', () => {
  const todo = missingFiles('xx');
  assert.equal(todo[0], 'src/i18n/xx/ui.ts', 'the frame first');
  for (const f of ['src/i18n/xx/home.ts', 'src/i18n/xx/about.ts', 'src/i18n/xx/docs.ts', 'src/content/docs/xx/getting-started.md', 'src/content/pages/xx/faq.md', 'src/content/showcase/xx/moonpiano.md', 'src/i18n/xx/not-found.ts']) {
    assert.ok(todo.includes(f), f);
  }
  for (const f of ['imprint', 'privacy-policy', 'privacy-policy-kotlin-test-app']) assert.ok(!todo.includes(`src/content/pages/xx/${f}.md`), `${f} stays English`);
  assert.ok(!todo.some((f) => f.includes('/blog/') || f.endsWith('/blog-post.ts')), 'blog posts are translated on request: i18n:todo never asks for one');
});

test('i18n: a mute button\'s name contains the word on it as whole words, in every language (WCAG 2.5.3)', async () => {
  // As axe's label-content-name-mismatch compares: lower case, split into words, in sequence.
  const words = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  for (const file of ['src/i18n/en/demo.ts', ...files.filter((t) => t.file.endsWith('/demo.ts')).map((t) => t.file)]) {
    const { client } = (await import(pathToFileURL(abs(file)).href)).default;
    const name = words(client.mute).join(' ');
    assert.ok(` ${name} `.includes(` ${words(client.muteButton).join(' ')} `), `${file}: "${client.mute}" lacks the word "${client.muteButton}"`);
  }
});

/** Everything wrong with one translation file against its English one, as messages. */
async function problemsOf(t) {
  return t.kind === 'strings'
    ? stringsProblems((await import(pathToFileURL(abs(t.english)).href)).default, (await import(pathToFileURL(abs(t.file)).href)).default, t.lang)
    : markdownProblems(readFileSync(abs(t.english), 'utf8'), readFileSync(abs(t.file), 'utf8'), t.kind, t.lang);
}

// The names we keep off this site have this one test (skipped without the list), so the per-file
// tests below run all their other checks for everyone. Its messages give file, language, key or
// field, the list's item number and the character; they never print the matched text.
// Without the list it skips, or fails where OFF_SITE_NAMES_REQUIRED is true (CI's runs with secrets).
test('i18n: no translation names a name we keep off this site', { skip: skipWithoutList }, async () => {
  assertListSupplied();
  const hits = [];
  for (const t of files) for (const p of await problemsOf(t)) if (isOffSite(p)) hits.push(`${t.file} (${t.lang}): ${p}`);
  assert.ok(hits.length === 0, hits.join('\n'));
});

for (const t of files) {
  test(`i18n: ${t.file}`, async () => {
    // Other messages quote the translation: a name of the list in that quote is replaced.
    const problems = (await problemsOf(t)).filter((p) => !isOffSite(p)).map((p) => redactOffSiteNames(p));
    assert.deepEqual(problems, []);
  });
}
