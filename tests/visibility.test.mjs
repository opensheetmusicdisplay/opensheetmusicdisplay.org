// What search engines, AI assistants and the analytics see, checked on the build:
// - the sitemap and llms.txt leave out the thank-you pages, /wp-content/ and the AI demo;
// - a production build (with a dummy Usermaven key, which CI never has) loads Usermaven through
//   /um/ only, by sendBeacon, waits for the visitor's first real input before it counts (the
//   thank-you pages count at once), loads the custom events, and makes the head request nothing
//   from another host. The 404 answer counts the visit but runs no custom event.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { at, assertFreshBuild } from './helpers/worker.mjs';
import { switches } from '../src/switches.mjs';

const SITE = 'https://opensheetmusicdisplay.org';
const EXCLUDED = ['/custom-development/sent/', '/github-sponsor-sign-up/sent/', '/newsletter/confirmed/', '/demos/ai-accompaniment/', '/wp-content/'];

test('the sitemap and llms.txt leave out the thank-you pages, /wp-content/ and the AI demo', () => {
  assertFreshBuild();
  // The pages exist, so leaving them out is the filter's doing. The AI demo's page exists only
  // while its build switch is on (src/switches.mjs); off, it is not built at all.
  for (const file of [
    'custom-development/sent/index.html',
    'github-sponsor-sign-up/sent/index.html',
    'newsletter/confirmed/index.html',
    'de/newsletter/confirmed/index.html',
    'wp-content/uploads/sites/2/osmd-braille-demo/index.html',
  ]) {
    assert.ok(existsSync(at(`dist/${file}`)), `dist/${file} exists`);
  }
  assert.equal(existsSync(at('dist/demos/ai-accompaniment/index.html')), switches.aiDemo, 'the AI demo page follows its switch');
  if (!switches.aiDemo) assert.doesNotMatch(readFileSync(at('dist/demos/index.html'), 'utf8'), /ai-accompaniment|AI accompaniment/, '/demos/ does not list it');
  const sitemap = [...readFileSync(at('dist/sitemap-0.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const llms = [...readFileSync(at('dist/llms.txt'), 'utf8').matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]);
  assert.match(readFileSync(at('dist/sitemap-index.xml'), 'utf8'), /<loc>https:\/\/opensheetmusicdisplay\.org\/sitemap-0\.xml<\/loc>/);
  for (const [name, list] of [['sitemap', sitemap], ['llms.txt', llms]]) {
    assert.ok(list.length > 50, `${name} lists the site (${list.length})`);
    for (const url of list) {
      const { pathname } = new URL(url);
      assert.ok(!EXCLUDED.some((p) => pathname.replace(/^\/[a-z]{2}\//, '/').startsWith(p)), `${name} lists ${url}`);
    }
    assert.ok(list.includes(`${SITE}/docs/ai-assistants/`), `${name} lists the guide for coding assistants`);
    assert.ok(list.includes(`${SITE}/docs/`), `${name} lists the docs`);
  }
});

let out;
before(async () => {
  out = mkdtempSync(path.join(tmpdir(), 'osmd-org-prod-'));
  await promisify(execFile)(process.execPath, [at('node_modules/astro/bin/astro.mjs'), 'build', '--outDir', out], {
    cwd: at('.'),
    env: { ...process.env, PUBLIC_SITE_ENV: 'production', PUBLIC_USERMAVEN_KEY: 'UMdummy00', ASTRO_TELEMETRY_DISABLED: '1' },
    maxBuffer: 64 * 1024 * 1024,
  });
});
after(() => out && rmSync(out, { recursive: true, force: true }));

const head = (file) => readFileSync(path.join(out, file), 'utf8').split('</head>')[0];

/**
 * The HTML and the text of every build script it loads. Astro inlines a small module script and
 * links a bigger one, or one that shares a chunk with another script (the custom events share the
 * kit's track() with the footer's newsletter form), so a check for a script's code reads both.
 */
const withScripts = (html) =>
  [html, ...[...html.matchAll(/<script[^>]*\ssrc="(\/_astro\/[^"]+\.js)"/g)].map((m) => readFileSync(path.join(out, m[1]), 'utf8'))].join('\n');

/** Every address the head makes the browser request: script and link files, and the loader's script. */
function requested(html) {
  const urls = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
  for (const [tag] of html.matchAll(/<link\b[^>]*>/g)) {
    const rel = tag.match(/\srel="([^"]+)"/)?.[1] ?? '';
    const href = tag.match(/\shref="([^"]+)"/)?.[1];
    if (href && /stylesheet|preload|modulepreload|icon|manifest|prefetch|preconnect|dns-prefetch/.test(rel)) urls.push(href);
  }
  assert.ok(urls.length >= 4, 'found the requests in the head');
  for (const [, src] of html.matchAll(/s\.src="([^"]+)"/g)) urls.push(src);
  return urls;
}

// The kit's loader (lib/usermaven-loader.js) either listens for the first real input or starts at once.
const WAITS = /l\.rel="preload";.*w\.addEventListener\(n,input,o\)/s;
const STARTS = /w\.__usermavenStart=start;start\(\);/;

test('production head: Usermaven through /um/, by sendBeacon, with the custom events', () => {
  for (const file of ['index.html', 'docs/index.html', 'compare/index.html', 'de/index.html']) {
    const html = head(file);
    assert.match(html, /s\.src="\/um\/lib\.js"/, `${file}: the script from /um/`);
    assert.match(html, /setAttribute\("data-tracking-host","\/um"\)/, `${file}: events to /um`);
    assert.match(html, /setAttribute\("data-key","UMdummy00"\)/, `${file}: the build's key`);
    assert.match(html, /setAttribute\("data-use-beacon-api","true"\)/, `${file}: the sendBeacon switch`);
    assert.match(html, WAITS, `${file}: the script waits for the first real input`);
    assert.doesNotMatch(html, STARTS, `${file}: nothing starts the script without one`);
    assert.match(withScripts(html), /language_switched/, `${file}: the custom events`);
    assert.doesNotMatch(html, /usermaven\.com/, `${file}: no Usermaven host`);
    for (const url of requested(html)) {
      const host = new URL(url, SITE).host;
      assert.equal(host, 'opensheetmusicdisplay.org', `${file} requests ${url}`);
    }
  }
});

test('production thank-you pages count at once, in every language', () => {
  const pages = ['custom-development/sent', 'github-sponsor-sign-up/sent', 'newsletter/confirmed'];
  for (const lang of ['', 'de/', 'ja/']) {
    for (const page of pages) {
      const file = `${lang}${page}/index.html`;
      const html = head(file);
      assert.match(html, STARTS, `${file}: the script starts at once`);
      assert.doesNotMatch(html, WAITS, `${file}: it doesn't wait for an input`);
    }
  }
});

test('production 404 answer: the visit counts, no custom event runs', () => {
  const html = readFileSync(path.join(out, '404.html'), 'utf8');
  assert.match(html, /s\.src="\/um\/lib\.js"/);
  assert.doesNotMatch(withScripts(html), /contact_sent|language_switched/);
});
