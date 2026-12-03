// The about page's team (#team, src/components/pages/About.astro), checked on the build in
// every language the about page is built in (English, plus each language with
// src/i18n/<lang>/about.ts, src/i18n/pages.mjs): four people in a fixed order, each card linking its
// person's GitHub profile (the link is optional in About.astro; today all four have one) and
// showing their GitHub picture from this site's own files (scripts/team-avatars.mjs), and
// none of the claims the site never makes about listening (OSMD compares playing with existing
// MusicXML; it doesn't turn audio into notes).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { at, assertFreshBuild } from './helpers/worker.mjs';
import { languagesOf, localizePath } from '../src/i18n/locales.ts';

const NAMES = ['Simon Schmid', 'Thomas Buchstätter', 'Paul Deny', 'Justin Litten'];
const FORBIDDEN = ['turns audio into sheet music', 'transcribes', 'audio to sheet music'];

const aboutLocales = languagesOf('/about/');

/** The visible text of an HTML fragment: no tags, no scripts, entities for the few we write. */
const text = (html) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');

for (const locale of aboutLocales) {
  const path = localizePath('/about/', locale);

  test(`${path}: the team shows four people in order, each linked to their GitHub profile`, () => {
    assertFreshBuild();
    const doc = readFileSync(at(`dist${path}index.html`), 'utf8');
    const section = doc.match(/<section\b[^>]*\bid="team"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, `${path} has a #team section`);

    const cards = [...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
    assert.equal(cards.length, 4, 'four cards');
    const names = cards.map((c) => text(c.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] ?? '').trim());
    assert.deepEqual(names, NAMES);

    const linked = cards.map((c) => [...c.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map((m) => m[1]));
    assert.deepEqual(linked, [['https://github.com/sschmidTU'], ['https://github.com/bukaznik'], ['https://github.com/denyp96'], ['https://github.com/fredmeister77']], 'each card links its own GitHub profile and nothing else');
    for (const card of cards) assert.doesNotMatch(card, /<a\b(?![^>]*href="https:)/, 'no link without an address');
  });

  test(`${path}: each card has its person's picture, served from this site, decorative, with its size set`, () => {
    assertFreshBuild();
    const doc = readFileSync(at(`dist${path}index.html`), 'utf8');
    const section = doc.match(/<section\b[^>]*\bid="team"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
    assert.equal([...section.matchAll(/<img\b/g)].length, 4, 'four pictures in the team section');
    const cards = [...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
    for (const [i, card] of cards.entries()) {
      const imgs = [...card.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
      assert.equal(imgs.length, 1, `${NAMES[i]}: one picture in the card`);
      const img = imgs[0];
      // The value of an attribute; a bare attribute (the build writes alt="" as `alt`) is ''.
      const attr = (name) => {
        const m = img.match(new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s/>])`));
        return m ? (m[1] ?? '') : undefined;
      };
      assert.equal(attr('alt'), '', `${NAMES[i]}: alt="" (the name is next to it)`);
      assert.match(attr('width') ?? '', /^\d+$/, `${NAMES[i]}: width`);
      assert.match(attr('height') ?? '', /^\d+$/, `${NAMES[i]}: height`);
      assert.equal(attr('loading'), 'lazy', `${NAMES[i]}: loading="lazy"`);
      assert.equal(attr('decoding'), 'async', `${NAMES[i]}: decoding="async"`);
      const src = attr('src') ?? '';
      const srcset = attr('srcset') ?? '';
      // Our own domain: a path on this site (Astro's /_astro/ output), never another host.
      assert.match(src, /^\/_astro\/[^/]+\.(webp|avif)$/, `${NAMES[i]}: src is a modern format file of this site (${src})`);
      for (const url of [src, ...srcset.split(',').map((s) => s.trim().split(/\s+/)[0]).filter(Boolean)]) {
        assert.ok(url.startsWith('/') && !url.startsWith('//'), `${NAMES[i]}: ${url} is on this site`);
        assert.doesNotMatch(url, /githubusercontent|github\.com/, `${NAMES[i]}: nothing from GitHub`);
      }
    }
    assert.doesNotMatch(doc, /githubusercontent\.com/, 'the page loads nothing from GitHub\'s avatar host');
  });

  test(`${path}: none of the claims the site never makes`, () => {
    assertFreshBuild();
    const page = text(readFileSync(at(`dist${path}index.html`), 'utf8')).toLowerCase();
    for (const claim of FORBIDDEN) assert.ok(!page.includes(claim), `${path} does not say "${claim}"`);
  });
}
