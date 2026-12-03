// The authors' names: the map in src/data/authors.ts turns a post's WordPress user name into the
// name the site shows, and every post's user name is either in the map or knowingly without one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { authorName, authorNames, authorsWithoutName } from '../src/data/authors.ts';
import { at } from './helpers/worker.mjs';

test('the six named authors show their real names', () => {
  assert.equal(authorName('sschmid'), 'Simon Schmid');
  assert.equal(authorName('bukaznik'), 'Thomas Buchstaetter');
  assert.equal(authorName('dontneeda'), 'Donita Pascual');
  assert.equal(authorName('marin'), 'Marin Jurcic');
  assert.equal(authorName('justin'), 'Justin Litten');
  assert.equal(authorName('stefanmueller'), 'Stefan Mueller');
});

test('an unknown user name shows itself, also one that is an Object property', () => {
  assert.equal(authorName('nobody'), 'nobody');
  assert.equal(authorName('constructor'), 'constructor');
});

test('every post author is in the map or on the "not yet named" list', () => {
  assert.deepEqual(authorsWithoutName.filter((u) => u in authorNames), [], 'a named author is still on the "not yet named" list');
  const dir = at('src/content/blog');
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
  assert.ok(files.length >= 30, `only ${files.length} posts`);
  for (const f of files) {
    const front = readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1];
    const user = front.match(/^author: "(.+)"$/m)?.[1];
    assert.ok(user, `${f}: no author in the front matter`);
    assert.ok(user in authorNames || authorsWithoutName.includes(user), `${f}: author "${user}" has no name: add it to src/data/authors.ts`);
  }
});
