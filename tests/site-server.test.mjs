// builtPages() (scripts/site-server.mjs) lists what axe and layout audit. The page behind the login must
// never drop out of that list unseen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { builtPages, expectedLoginPages, LOGIN_PAGES, root } from '../scripts/site-server.mjs';
import { switches } from '../src/switches.mjs';

function fakeBuild(pages) {
  const dist = mkdtempSync(path.join(tmpdir(), 'osmd-dist-'));
  for (const p of pages) {
    mkdirSync(path.join(dist, p), { recursive: true });
    writeFileSync(path.join(dist, p, 'index.html'), '<!doctype html>');
  }
  writeFileSync(path.join(dist, 'index.html'), '<!doctype html>');
  return dist;
}

test('with the login the page behind it is audited; without it, left out', () => {
  const dist = fakeBuild(['docs', 'demos/ai-accompaniment']);
  try {
    assert.deepEqual(builtPages({ dist, expected: LOGIN_PAGES }), ['/', '/docs/']);
    assert.deepEqual(builtPages({ dist, withLogin: true, expected: LOGIN_PAGES }), ['/', '/demos/ai-accompaniment/', '/docs/']);
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test('with the login, a login page missing from the build is an error, not an empty audit', () => {
  const dist = fakeBuild(['docs']);
  try {
    assert.deepEqual(builtPages({ dist, expected: LOGIN_PAGES }), ['/', '/docs/'], 'without the login nothing is expected');
    assert.throws(() => builtPages({ dist, withLogin: true, expected: LOGIN_PAGES }), /ai-accompaniment.*not in the build/);
    assert.deepEqual(builtPages({ dist, withLogin: true, expected: [] }), ['/', '/docs/'], 'switched off, nothing is expected');
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
  assert.ok(LOGIN_PAGES.length > 0);
});

test('a switched-off login page that is in the build is an error (an old build)', () => {
  const dist = fakeBuild(['docs', 'demos/ai-accompaniment']);
  try {
    assert.throws(() => builtPages({ dist, expected: [] }), /ai-accompaniment.*switched off/);
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test('the real build holds the pages behind the login exactly while the AI demo is switched on', () => {
  assert.deepEqual(expectedLoginPages(), switches.aiDemo ? LOGIN_PAGES : []);
  const pages = builtPages({ withLogin: true });
  for (const l of LOGIN_PAGES) {
    assert.equal(pages.includes(l), switches.aiDemo, l);
    assert.equal(existsSync(path.join(root, 'dist', l, 'index.html')), switches.aiDemo, `dist${l}index.html`);
  }
});
