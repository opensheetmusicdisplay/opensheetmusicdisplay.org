// The helper behind the guard for names we keep off this site (tests/helpers/off-site-names.mjs),
// on made-up names, so it runs for everyone, list or not:
// - one parser for the variable and the file: commas and line breaks separate items, `#` starts a
//   comment, BOM and CRLF are fine; the variable first, then the file;
// - required mode: no item and OFF_SITE_NAMES_REQUIRED exactly `true` fails instead of skipping;
// - a bare name and a domain item give the patterns the guarding tests use, case ignored, with the
//   word boundaries of `\b` (also next to CJK characters) and regular-expression characters escaped;
// - hits name the item's number and position only; redaction leaves no match behind, and a quote
//   is cut from the redacted text, so it never ends inside a name.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  parseOffSiteNames,
  readOffSiteNames,
  patternsOf,
  findOffSiteNames,
  redactOffSiteNames,
  quoteAround,
  listRequired,
  skipFor,
  assertListSupplied,
  SKIP_REASON,
  MISSING_MESSAGE,
} from './helpers/off-site-names.mjs';

test('off-site names: one parser for the variable and the file', () => {
  // A file line with a comma holds two items, not one that never matches.
  assert.deepEqual(parseOffSiteNames('alpha, beta\n'), ['alpha', 'beta']);
  // The file as it is, put into the secret: its comment line is no item.
  const file = '﻿# The names we keep off this site. Never committed.\r\nalpha.example\r\n  beta  # a note\r\n';
  assert.deepEqual(parseOffSiteNames(file), ['alpha.example', 'beta']);
  // A variable that holds only a comment (or only separators) is no list.
  assert.deepEqual(parseOffSiteNames('# nothing yet'), []);
  assert.deepEqual(parseOffSiteNames(' , \n ,'), []);
  assert.deepEqual(parseOffSiteNames(undefined), []);
});

test('off-site names: the variable first, then the file, else nothing', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'off-site-'));
  try {
    const file = path.join(dir, 'list');
    writeFileSync(file, '# a comment\n Zorblat \n\nquix.example  # the domain form\n');
    assert.deepEqual(readOffSiteNames({ env: { OFF_SITE_NAMES: ' Zorblat, quix.example\nfrob ,, ' }, file }), ['Zorblat', 'quix.example', 'frob']);
    assert.deepEqual(readOffSiteNames({ env: { OFF_SITE_NAMES: '' }, file }), ['Zorblat', 'quix.example'], 'an empty variable counts as unset');
    assert.deepEqual(readOffSiteNames({ env: { OFF_SITE_NAMES: '# only a comment' }, file }), ['Zorblat', 'quix.example'], 'a variable without an item counts as unset');
    assert.deepEqual(readOffSiteNames({ env: {}, file }), ['Zorblat', 'quix.example']);
    assert.deepEqual(readOffSiteNames({ env: {}, file: path.join(dir, 'missing') }), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('off-site names: without a list the guard skips, or fails where the list is required', () => {
  assert.equal(listRequired({ OFF_SITE_NAMES_REQUIRED: 'true' }), true);
  for (const v of [undefined, '', 'false', 'TRUE', '1', ' true']) assert.equal(listRequired({ OFF_SITE_NAMES_REQUIRED: v }), false, String(v));
  assert.equal(skipFor([], false), SKIP_REASON);
  assert.match(SKIP_REASON, /OFF_SITE_NAMES/);
  assert.match(SKIP_REASON, /\.off-site-names/);
  assert.equal(skipFor([], true), false, 'required: the test runs, and fails');
  assert.equal(skipFor(['zorblat'], false), false);
  assert.throws(() => assertListSupplied([]), (e) => e.message === MISSING_MESSAGE);
  assert.match(MISSING_MESSAGE, /OFF_SITE_NAMES_REQUIRED.*secret OFF_SITE_NAMES/);
  assert.doesNotThrow(() => assertListSupplied(['zorblat']));
});

test('off-site names: the patterns of a bare name and of a domain', () => {
  const bare = patternsOf('Zorblat');
  for (const s of ['Zorblat', 'a zorblat b', 'ZORBLAT.', '(zorblat)', 'zorblatの', '用zorblat练习']) assert.match(s, bare.word, s);
  for (const s of ['Zorblats', 'xzorblat', 'zorblat_x', 'zorblat9']) assert.doesNotMatch(s, bare.word, s);
  assert.match('see zorblat.app', bare.domain);
  assert.doesNotMatch('zorblat. Next', bare.domain);

  const domain = patternsOf('quix.example');
  assert.match('quix', domain.word, 'a domain item guards its first label as a word');
  assert.match('https://QUIX.example/', domain.domain);
  assert.match('www.quix.example.org', domain.domain, 'no boundaries: inside a longer host too');
  assert.doesNotMatch('quixXexample', domain.domain, 'the dot is escaped');

  const odd = patternsOf('a+b');
  assert.match('x a+b y', odd.word);
  assert.doesNotMatch('aab', odd.word, 'the plus is escaped');
  assert.throws(() => patternsOf('.example'), /no name before its first dot/);
});

test('off-site names: hits name the item and the place, redaction leaves nothing', () => {
  const list = ['Zorblat', 'quix.example'];
  const text = 'One zorblat here, and https://quix.example there.';
  assert.deepEqual(findOffSiteNames(text, ['word'], list), [
    { item: 1, kind: 'word', index: 4 },
    { item: 2, kind: 'word', index: 30 },
  ]);
  assert.deepEqual(findOffSiteNames(text, ['domain'], list), [{ item: 2, kind: 'domain', index: 30 }]);
  const redacted = redactOffSiteNames(text, list);
  assert.deepEqual(findOffSiteNames(redacted, ['word', 'domain'], list), []);
  assert.equal(redacted, 'One [off-site name 1] here, and https://[off-site name 2] there.');
});

test('off-site names: a quote is cut from the redacted text, never inside a name', () => {
  // A 30-character window after the dash ends inside the domain: cut first, it would keep "alph".
  const text = `– ${'y'.repeat(25)}alpha.example`;
  assert.equal(text.match(/.{0,30}–.{0,30}/)[0].endsWith('alph'), true, 'the case: cutting first leaves a piece');
  const quote = quoteAround(text, /–/, 30, ['alpha.example']);
  assert.ok(quote.startsWith('– yyy'), quote);
  assert.doesNotMatch(quote, /alph/i);
  assert.equal(quoteAround('no dash here', /–/, 30, ['alpha.example']), undefined);
});
