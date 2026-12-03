// Showcase cards and entry pages (src/components/ShowcaseCard.astro, src/pages/showcase/[slug].astro):
// - a card shows the entry's logo, never its screenshot; an entry without a logo, also one with a
//   screenshot, gets the greyed-out OSMD mark in the same area instead (MarkPlaceholder):
//   decorative, no link, no image;
// - the screenshot with OSMD's sheet music is on the entry's own page, with its text alternative;
// - entries without a screenshot (a verified project whose sheet music is behind a login, see
//   src/content.config.ts) build, and no card or page has an <img> without a src;
// - an entry with `image` but no `imageAlt` fails content sync (the step that starts every build)
//   with the schema's message.
// The real entries and the fixtures in tests/fixtures/showcase/ are built in a copy of the site in
// .test-builds/ (git-ignored, removed after the run): src and the config copied, the rest linked.
// It sits inside the repository so that packages resolve from its node_modules/ by their real paths
// (a linked node_modules/ breaks Vite). The real src/ and dist/ stay untouched.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import path from 'node:path';
import { at } from './helpers/worker.mjs';

const FIXTURES = at('tests/fixtures/showcase');
const GOOD = ['zz-fixture-no-image', 'zz-fixture-logo-only', 'zz-fixture-screenshot-no-logo'];
const BAD = 'zz-fixture-image-no-alt';
/** The pages that show showcase cards: the index in English and one more language, and the home page's section. */
const CARD_PAGES = ['showcase/index.html', 'de/showcase/index.html', 'index.html'];

let dir;
const astro = (...args) =>
  spawnSync(process.execPath, [at('node_modules/astro/bin/astro.mjs'), ...args], {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    timeout: 8 * 60_000,
  });
const addFixture = (name) => cpSync(path.join(FIXTURES, `${name}.md`), path.join(dir, 'src/content/showcase', `${name}.md`));
const read = (p) => readFileSync(path.join(dir, 'dist', p), 'utf8');
const imgs = (html) => [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
/** Every <img> tag in an HTML fragment whose src is missing or empty. */
const imgsWithoutSrc = (html) => imgs(html).filter((tag) => !attr(tag, 'src'));
/** True if an <img> shows the given source file: Astro names its variants /_astro/<basename>.<hash>... */
const shows = (tag, file) => {
  const base = path.basename(file).replace(/\.[^.]+$/, '');
  return [attr(tag, 'src'), attr(tag, 'srcset')].some((v) => v && new RegExp(`/_astro/${base}\\.`).test(v));
};
/** The entries in the copy's src/content/showcase/, with the image fields of their frontmatter. */
const entries = () =>
  readdirSync(path.join(dir, 'src/content/showcase'))
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const front = readFileSync(path.join(dir, 'src/content/showcase', f), 'utf8').split(/^---$/m)[1] ?? '';
      const field = (k) => front.match(new RegExp(`^${k}:\\s*(\\S.*?)\\s*$`, 'm'))?.[1];
      return { id: f.replace(/\.md$/, ''), logo: field('logo'), image: field('image'), imageAlt: field('imageAlt') };
    });
const cardsOn = (page) => [...read(page).matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map((m) => m[1]);
const cardOf = (cards, id) => cards.find((c) => c.includes(`/showcase/${id}/"`));
const mainOf = (html) => html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? html;

before(() => {
  mkdirSync(at('.test-builds'), { recursive: true });
  dir = mkdtempSync(path.join(at('.test-builds'), 'showcase-'));
  for (const name of readdirSync(at('.'))) {
    if (['src', 'dist', 'node_modules', '.astro', '.git', '.wrangler', '.test-builds', 'astro.config.mjs'].includes(name)) continue;
    symlinkSync(at(name), path.join(dir, name));
  }
  cpSync(at('src'), path.join(dir, 'src'), { recursive: true });
  cpSync(at('astro.config.mjs'), path.join(dir, 'astro.config.mjs'));
});
after(() => dir && rmSync(dir, { recursive: true, force: true }));

test('showcase: cards show the logo, entry pages the screenshot', { timeout: 10 * 60_000 }, async (t) => {
  for (const name of GOOD) addFixture(name);
  const run = astro('build');
  assert.equal(run.status, 0, `the build passes:\n${(run.stdout + run.stderr).slice(-3000)}`);
  const all = entries();
  assert.ok(all.filter((e) => e.logo).length >= 8, 'the real entries with a logo are in the build');

  await t.test('every card of an entry with a logo shows the logo, decorative, and not the screenshot', () => {
    const cards = cardsOn('showcase/index.html');
    for (const e of all.filter((e) => e.logo)) {
      const card = cardOf(cards, e.id);
      assert.ok(card, `${e.id} has a card on /showcase/`);
      const tags = imgs(card);
      assert.equal(tags.length, 1, `${e.id}: one picture on the card`);
      assert.ok(shows(tags[0], e.logo), `${e.id}: the card shows the logo (${e.logo}):\n${tags[0]}`);
      if (e.image) assert.ok(!shows(tags[0], e.image), `${e.id}: the card doesn't show the screenshot`);
      assert.match(tags[0], /\salt(=""|(?=[\s>]))/, `${e.id}: the logo is decorative (the name follows)`);
      assert.doesNotMatch(card, /data-showcase-placeholder/, `${e.id}: no placeholder beside the logo`);
    }
    // The case the old card got wrong: MoonPiano has a screenshot, and its card shows the logo.
    assert.ok(!/<img\b[^>]*\salt="MoonPiano playing/.test(cardOf(cards, 'moonpiano') ?? ''), "MoonPiano's card doesn't show its screenshot");
  });

  await t.test('an entry without a logo gets the placeholder and no picture, also with a screenshot', () => {
    const cards = cardsOn('showcase/index.html');
    const without = all.filter((e) => !e.logo);
    assert.ok(without.some((e) => e.image), 'the fixtures include an entry with a screenshot and no logo');
    for (const e of without) {
      const card = cardOf(cards, e.id);
      assert.ok(card, `${e.id} has a card on /showcase/`);
      assert.equal(imgs(card).length, 0, `${e.id}: no <img> on the card`);
      const boxes = [...card.matchAll(/<div\b[^>]*data-showcase-placeholder[^>]*>([\s\S]*?<\/svg>)\s*<\/div>/g)];
      assert.equal(boxes.length, 1, `${e.id}: exactly one placeholder`);
      const [box, inner] = boxes[0];
      assert.match(box, /\baria-hidden="true"/, `${e.id}: the placeholder is hidden from assistive technology`);
      assert.doesNotMatch(inner, /<(a|img|button|input)\b|tabindex|<title/i, `${e.id}: no link, no image, nothing focusable or named in it`);
      assert.doesNotMatch(box, /\b(href|src|srcset|url\()\s*=?\s*["']?(https?:)?\/\//, `${e.id}: nothing loads from another host`);
      assert.match(card, /<h[23]\b/, `${e.id}: the card keeps its heading`);
    }
  });

  await t.test('the home page and the translated index use the same card', () => {
    for (const page of CARD_PAGES.filter((p) => existsSync(path.join(dir, 'dist', p)))) {
      const cards = cardsOn(page).filter((c) => /\/showcase\/[^/"]+\/"/.test(c));
      assert.ok(cards.length > 0, `${page} has showcase cards`);
      for (const card of cards) {
        const id = card.match(/\/showcase\/([^/"]+)\/"/)[1];
        const e = all.find((x) => x.id === id);
        assert.ok(e, `${page}: the card for ${id} belongs to an entry`);
        const tags = imgs(card);
        assert.equal(tags.length, e.logo ? 1 : 0, `${page}: ${id} has ${e.logo ? 'its logo' : 'no picture'}`);
        if (e.logo) assert.ok(shows(tags[0], e.logo), `${page}: ${id} shows its logo`);
        assert.equal(card.match(/data-showcase-placeholder/g)?.length ?? 0, e.logo ? 0 : 1, `${page}: ${id} has ${e.logo ? 'no placeholder' : 'the placeholder'}`);
      }
    }
  });

  await t.test('no card image lacks a src, a width or a height', () => {
    for (const page of CARD_PAGES.filter((p) => existsSync(path.join(dir, 'dist', p)))) {
      for (const card of cardsOn(page).filter((c) => /\/showcase\/[^/"]+\/"/.test(c))) {
        for (const tag of imgs(card)) {
          assert.ok(attr(tag, 'src'), `${page}: a card image has a src:\n${tag}`);
          assert.match(attr(tag, 'width') ?? '', /^\d+$/, `${page}: a card image has a width:\n${tag}`);
          assert.match(attr(tag, 'height') ?? '', /^\d+$/, `${page}: a card image has a height:\n${tag}`);
          assert.equal(attr(tag, 'loading'), 'lazy', `${page}: a card image loads lazily:\n${tag}`);
        }
      }
    }
  });

  await t.test('every entry page with a screenshot shows it with a text alternative; the logo beside the name', () => {
    for (const e of all) {
      const main = mainOf(read(`showcase/${e.id}/index.html`));
      assert.deepEqual(imgsWithoutSrc(main), [], `${e.id}: no <img> without a src on its page`);
      assert.doesNotMatch(main, /data-showcase-placeholder/, `${e.id}: the placeholder is for cards only, not the entry's page`);
      const tags = imgs(main);
      if (e.image) {
        const shot = tags.find((tag) => shows(tag, e.image));
        assert.ok(shot, `${e.id}: its page shows the screenshot (${e.image})`);
        assert.ok((attr(shot, 'alt') ?? '').trim().length >= 10, `${e.id}: the screenshot has a text alternative:\n${shot}`);
        assert.match(attr(shot, 'width') ?? '', /^\d+$/, `${e.id}: the screenshot has a width`);
      } else {
        assert.ok(!tags.some((tag) => attr(tag, 'alt')?.trim()), `${e.id}: no screenshot, no described picture on its page`);
      }
      if (e.logo) {
        const logo = tags.find((tag) => shows(tag, e.logo));
        assert.ok(logo, `${e.id}: its page shows the logo`);
        assert.match(logo, /\salt(=""|(?=[\s>]))/, `${e.id}: the logo on its page is decorative (the h1 names it)`);
      }
    }
  });
});

test('showcase: an entry with image but no imageAlt fails, with the schema\'s message', { timeout: 5 * 60_000 }, () => {
  addFixture(BAD);
  const run = astro('sync');
  const out = run.stdout + run.stderr;
  assert.notEqual(run.status, 0, `content sync fails:\n${out.slice(-2000)}`);
  assert.match(out, /image and imageAlt go together/, 'the message says what to fix');
  assert.match(out, new RegExp(BAD), 'and names the entry');
});
