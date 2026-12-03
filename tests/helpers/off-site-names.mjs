// The names we keep off this site, for the tests that guard against them
// (tests/home-trusted.test.mjs, tests/i18n-translations.test.mjs). The list is not in the
// repository, which is public: naming them here would tell every reader what the guard hides.
//
// Where the list comes from: the environment variable OFF_SITE_NAMES (CI sets it from the
// repository secret of the same name, in one step of its own) or, when that is unset, empty or
// holds no item, the git-ignored file .off-site-names at the repository's root. Both are read the
// same way (parseOffSiteNames): commas and line breaks separate items, `#` starts a comment to the
// end of its line, a byte order mark and CRLF line ends are fine, empty items are dropped. So the
// file can go into the secret as it is: `gh secret set OFF_SITE_NAMES < .off-site-names`.
// An item is a bare name (`name`) or a domain whose first label is the name (`name.tld`).
//
// Without a list, the guarding tests skip with SKIP_REASON; they never fail for someone who
// cloned the repository without it. With OFF_SITE_NAMES_REQUIRED set to exactly `true` (CI does
// so on every run that gets secrets), a missing list fails them instead (assertListSupplied).
//
// A failure message never prints the matched text: it gives the item's number in the list and the
// place (file, language, key or field, line, character). File names and keys are in the
// repository anyway. Messages that quote a translation for another reason quote it redacted.
//
//   import { skipWithoutList, assertListSupplied, findOffSiteNames } from './helpers/off-site-names.mjs';
//   test('no page names one', { skip: skipWithoutList }, () => {
//     assertListSupplied();
//     for (const hit of findOffSiteNames(html, ['word', 'domain'])) assert.fail(`item ${hit.item}, ${hit.kind}, at ${hit.index}`);
//   });
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
export const LIST_FILE = path.join(root, '.off-site-names');

export const SKIP_REASON =
  'the list of names we keep off this site is not supplied: set OFF_SITE_NAMES or write .off-site-names at the repository root (items separated by commas or line breaks, # starts a comment); see README.md';
export const MISSING_MESSAGE =
  'OFF_SITE_NAMES_REQUIRED is true, but the list of names we keep off this site has no item: set the repository secret OFF_SITE_NAMES (GitHub: Settings, Secrets and variables, Actions; README.md, Deploy), or locally the variable OFF_SITE_NAMES or the file .off-site-names';

/**
 * The items of a list given as text, the same for the variable and the file: commas and line
 * breaks separate items, `#` starts a comment to the end of its line, a leading byte order mark
 * and CR are dropped, items are trimmed, empty items dropped.
 */
export function parseOffSiteNames(text) {
  return String(text ?? '')
    .replace(/^﻿/, '')
    .split(/\r?\n|\r/)
    .flatMap((line) => line.replace(/#.*$/, '').split(','))
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * The list: from `env.OFF_SITE_NAMES` or, when that is unset, empty or holds no item, from `file`.
 * An empty array when neither has an item.
 */
export function readOffSiteNames({ env = process.env, file = LIST_FILE } = {}) {
  const fromEnv = parseOffSiteNames(env.OFF_SITE_NAMES);
  if (fromEnv.length) return fromEnv;
  return existsSync(file) ? parseOffSiteNames(readFileSync(file, 'utf8')) : [];
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** A word boundary as `\b` draws it (ASCII letters, digits, underscore), also for a name that starts or ends with another character. */
const NOT_BEFORE = '(?<![A-Za-z0-9_])';
const NOT_AFTER = '(?![A-Za-z0-9_])';

/**
 * The patterns for one item, case ignored:
 * - `word`: the name as a whole word (as `\bname\b`; in CJK text the name next to a character
 *   counts, as it did with `\b`);
 * - `domain`: for a domain item, the domain's text with no boundary on either side, so it also
 *   matches inside a longer host (`www.name.tld`, `name.tld.example`, `xname.tld`), as the test it
 *   replaces did; for a bare name, the name followed by a dot and a label (`name.` + `[a-z0-9]...`).
 * Regular-expression characters in the item are escaped.
 */
export function patternsOf(item) {
  const dot = item.indexOf('.');
  const name = dot < 0 ? item : item.slice(0, dot);
  if (!name) throw new Error('an item of the list of off-site names has no name before its first dot');
  return {
    word: new RegExp(`${NOT_BEFORE}${escape(name)}${NOT_AFTER}`, 'i'),
    domain: dot < 0 ? new RegExp(`${escape(name)}\\.[a-z0-9][a-z0-9-]*`, 'i') : new RegExp(escape(item), 'i'),
  };
}

/** The list for this run, read once. */
export const offSiteNames = readOffSiteNames();
/** True when a missing list must fail the guarding tests (OFF_SITE_NAMES_REQUIRED is exactly `true`). */
export const listRequired = (env = process.env) => env.OFF_SITE_NAMES_REQUIRED === 'true';
/** For node:test's `skip`: false with a list or when the list is required, the reason otherwise. */
export const skipFor = (list, required) => (list.length || required ? false : SKIP_REASON);
export const skipWithoutList = skipFor(offSiteNames, listRequired());
/** Throws MISSING_MESSAGE when the list has no item (reached only when it is required). */
export function assertListSupplied(list = offSiteNames) {
  if (!list.length) throw new Error(MISSING_MESSAGE);
}

/**
 * Every place in `text` where an item of `list` matches, for the pattern kinds asked for:
 * `{ item, kind, index }`, `item` counting from 1. Nothing of the matched text is returned.
 */
export function findOffSiteNames(text, kinds = ['word'], list = offSiteNames) {
  const hits = [];
  list.forEach((entry, i) => {
    const patterns = patternsOf(entry);
    for (const kind of kinds) {
      for (const m of text.matchAll(new RegExp(patterns[kind].source, 'gi'))) hits.push({ item: i + 1, kind, index: m.index });
    }
  });
  return hits;
}

/** `text` with every word or domain match of the list replaced, for messages that quote other text. */
export function redactOffSiteNames(text, list = offSiteNames) {
  let out = text;
  list.forEach((entry, i) => {
    const { word, domain } = patternsOf(entry);
    for (const re of [domain, word]) out = out.replace(new RegExp(re.source, 'gi'), `[off-site name ${i + 1}]`);
  });
  return out;
}

/**
 * Up to `width` characters on each side of the first match of `re` in `text`, cut from the
 * redacted text, so a cut never leaves part of a name behind. Undefined without a match.
 */
export function quoteAround(text, re, width = 30, list = offSiteNames) {
  const safe = redactOffSiteNames(text, list);
  return safe.match(new RegExp(`.{0,${width}}(?:${re.source}).{0,${width}}`, re.flags.replace(/[gy]/g, '')))?.[0];
}

/** The 1-based line of character `index` in `text`. */
export const lineAt = (text, index) => text.slice(0, index).split('\n').length;
