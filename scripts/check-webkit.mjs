// The header in Safari's engine: Playwright's WebKit, by mouse on a desktop at 1280 px (the menu
// is the second row under the header) and at 1440 px (the menu is inline), and by tap() on an
// iPhone. Safari never focuses a link or button on a click or tap, which Chrome does, so a menu
// that closes on "focus left" works in Chrome and is dead in Safari (musicxml.tools, 2026-10-31).
//
//   npm run check:webkit                       the local build, through the Worker
//   node scripts/check-webkit.mjs https://...  a deployed site
//
// Also the home page's live score: no request under /soundfonts/ before the first Play, at least one
// after it (the sounds load on the first Play only: the sponsors' player is wired then, and a visitor
// who only reads the page pays nothing for them; see src/components/ScoreDemo.astro).
//
// Needs Playwright's WebKit (`npx playwright install webkit`). Exit code 1 on any failure.
import { webkit, devices } from 'playwright';
import { startSite } from './site-server.mjs';

const site = await startSite(process.argv[2]);
const origin = new URL(site.base).origin;
const browser = await webkit.launch();
const phone = devices['iPhone 15'] ?? devices['iPhone 14'];
let passed = 0;
let failed = 0;

function check(ok, what, detail = '') {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${detail ? `: ${detail}` : ''}`);
}

async function context(kind, options = {}) {
  const ctx = await browser.newContext({
    ...(kind === 'phone' ? phone : { viewport: VIEWPORTS[kind] }),
    locale: 'en-US',
    colorScheme: 'light',
    ...options,
  });
  await ctx.route('**/*', (route) => (route.request().url().startsWith(origin) ? route.continue() : route.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  return { ctx, page, errors };
}

/** The header's inline menu starts at 1440 px (src/components/Header.astro); below it, the second row. */
const VIEWPORTS = { desktop: { width: 1280, height: 800 }, wide: { width: 1440, height: 900 } };
const press = (kind, locator, options) => (kind === 'phone' ? locator.tap(options) : locator.click(options));
/** Settled: the score demo's fetches done, so leaving the page cuts nothing off. */
const settle = (page) => page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
const path = (page) => new URL(page.url()).pathname;
const langCookie = async (ctx) => (await ctx.cookies()).find((c) => c.name === 'lang')?.value;
const menuOpen = (page) => page.evaluate(() => document.querySelector('details[data-language-menu]').open);
const header = (page) =>
  page.evaluate(() => {
    const h = document.querySelector('[data-sticky-header]');
    const box = h.getBoundingClientRect();
    return {
      top: Math.round(box.top),
      height: Math.round(box.height),
      position: getComputedStyle(h).position,
      cssHeight: getComputedStyle(document.documentElement).getPropertyValue('--sticky-header-h').trim(),
      onTop: h.contains(document.elementFromPoint(box.left + 30, box.top + 20)),
    };
  });

for (const kind of ['desktop', 'wide', 'phone']) {
  const label =
    kind === 'phone'
      ? `phone (${phone.viewport.width}x${phone.viewport.height}, tap)`
      : `${kind} (${VIEWPORTS[kind].width}x${VIEWPORTS[kind].height}, click)`;
  console.log(`\n# ${label}`);

  // The header stays at the top while the page scrolls, above the content.
  {
    const { ctx, page, errors } = await context(kind);
    await page.goto(`${site.base}/docs/`);
    await settle(page);
    await page.evaluate(() => scrollTo(0, 1200));
    await page.waitForTimeout(200);
    const h = await header(page);
    const scrolled = await page.evaluate(() => scrollY);
    check(scrolled > 0 && h.top === 0 && h.position === 'sticky' && h.onTop, 'header sticks while scrolling', JSON.stringify({ scrolled, ...h }));
    check(h.cssHeight === `${h.height}px` || Math.abs(parseFloat(h.cssHeight) - h.height) < 1, '--sticky-header-h is its height', h.cssHeight);
    // Which of the header's two menus shows: the inline one from 1440 px, the second row below.
    const shown = await page.evaluate(() => [...document.querySelectorAll('header nav')].map((n) => getComputedStyle(n).display !== 'none'));
    const want = kind === 'wide' ? [true, false] : [false, true];
    check(JSON.stringify(shown) === JSON.stringify(want), kind === 'wide' ? 'the inline menu shows, the second row does not' : 'the second row shows, the inline menu does not', JSON.stringify(shown));
    // A navigation link in the header, the one a visitor sees, pressed while scrolled.
    await press(kind, page.locator('header nav a[href="/showcase/"]').filter({ visible: true }).first());
    await page.waitForURL('**/showcase/');
    check(path(page) === '/showcase/', 'a header link works while scrolled', path(page));
    check(errors.length === 0, 'no page errors', errors.join(' | '));
    await ctx.close();
  }

  // The language menu: open, pick, the cookie, and the Worker using it on the next visit.
  {
    const { ctx, page, errors } = await context(kind);
    await page.goto(`${site.base}/`);
    await settle(page);
    const summary = page.locator('details[data-language-menu] > summary');
    await press(kind, summary);
    check(await menuOpen(page), 'the menu opens');
    await press(kind, page.locator('details[data-language-menu] a[data-language="de"]'));
    await page.waitForURL('**/de/');
    await settle(page);
    check(path(page) === '/de/', 'picking Deutsch opens /de/', path(page));
    check((await langCookie(ctx)) === 'de', 'the pick is in the lang cookie', await langCookie(ctx));
    check(!(await menuOpen(page)), 'the menu is closed on the new page');
    await page.goto(`${site.base}/`);
    await settle(page);
    check(path(page) === '/de/', 'the next visit to / opens /de/ (Worker)', path(page));

    // An English-only page (the legal pages stay English): the menu leads to the language's home page.
    await page.goto(`${site.base}/imprint/`);
    await press(kind, page.locator('details[data-language-menu] > summary'));
    await press(kind, page.locator('details[data-language-menu] a[data-language="ja"]'));
    await page.waitForURL('**/ja/');
    await settle(page);
    check(path(page) === '/ja/' && (await langCookie(ctx)) === 'ja', 'from an English-only page, 日本語 opens /ja/', `${path(page)} lang=${await langCookie(ctx)}`);

    // Pressing elsewhere closes it; so does Escape (desktop).
    await press(kind, page.locator('details[data-language-menu] > summary'));
    check(await menuOpen(page), 'the menu opens again');
    // The heading's left end: the list drops down on the right.
    await press(kind, page.locator('main h1').first(), { position: { x: 4, y: 4 } });
    check(!(await menuOpen(page)), 'pressing elsewhere closes it');
    if (kind !== 'phone') {
      await page.locator('details[data-language-menu] > summary').click();
      await page.keyboard.press('Escape');
      check(!(await menuOpen(page)), 'Escape closes it');
    }
    check(errors.length === 0, 'no page errors', errors.join(' | '));
    await ctx.close();
  }

  // The theme toggle: dark, kept across a reload, and back to the system.
  {
    const { ctx, page, errors } = await context(kind);
    await page.goto(`${site.base}/`);
    await settle(page);
    const state = () =>
      page.evaluate(() => ({
        theme: document.documentElement.dataset.theme,
        pressed: document.querySelector('[data-theme-toggle]').getAttribute('aria-pressed'),
        stored: localStorage.getItem('theme'),
        bars: document.querySelector('meta[name="theme-color"]').content,
        sun: getComputedStyle(document.querySelector('[data-theme-icon="sun"]')).display,
      }));
    const start = await state();
    check(start.theme === 'light' && start.pressed === 'false' && start.sun === 'none', 'light by the system', JSON.stringify(start));
    await press(kind, page.locator('[data-theme-toggle]'));
    const dark = await state();
    check(dark.theme === 'dark' && dark.pressed === 'true' && dark.stored === 'dark' && dark.bars === '#1f2328' && dark.sun !== 'none', 'the toggle turns it dark', JSON.stringify(dark));
    await page.reload();
    await settle(page);
    check((await state()).theme === 'dark', 'dark after a reload');
    await press(kind, page.locator('[data-theme-toggle]'));
    const back = await state();
    check(back.theme === 'light' && back.stored === null && back.bars === '#ffffff', 'back to the system, nothing stored', JSON.stringify(back));
    check(errors.length === 0, 'no page errors', errors.join(' | '));
    await ctx.close();
  }

  // The home page's score: no sound loads before the first Play, and the first Play loads some.
  {
    const { ctx, page, errors } = await context(kind);
    const soundfonts = [];
    page.on('request', (r) => {
      const { pathname } = new URL(r.url());
      if (pathname.startsWith('/soundfonts/')) soundfonts.push(pathname);
    });
    await page.goto(`${site.base}/`);
    await page.locator('[data-score-demo] [data-osmd]').scrollIntoViewIfNeeded();
    await page.waitForSelector('[data-score-demo] [data-osmd] svg', { timeout: 20000 }).catch(() => {});
    await settle(page);
    await page.waitForTimeout(1500); // a late request would show now
    check(await page.locator('[data-score-demo] [data-osmd] svg').count() > 0, 'the home page score is drawn');
    check(soundfonts.length === 0, 'no request under /soundfonts/ before the first Play', soundfonts.join(', '));
    const play = page.locator('[data-score-demo] [data-play]');
    await page.waitForFunction(() => !document.querySelector('[data-score-demo] [data-play]').disabled, null, { timeout: 15000 }).catch(() => {});
    await press(kind, play);
    for (let i = 0; i < 150 && soundfonts.length === 0; i++) await page.waitForTimeout(100);
    check(soundfonts.length > 0, 'the first Play requests a file under /soundfonts/', soundfonts[0] ?? 'none after 15 s');
    check(errors.length === 0, 'no page errors', errors.join(' | '));
    await ctx.close();
  }
}

// A phone held sideways: the header goes with the page (the kit sticks it on screens 32rem high).
{
  console.log('\n# phone sideways');
  const landscape = devices[`${phone === devices['iPhone 15'] ? 'iPhone 15' : 'iPhone 14'} landscape`];
  const { ctx, page } = await context('phone', landscape);
  await page.goto(`${site.base}/docs/`);
  await page.evaluate(() => scrollTo(0, 800));
  await page.waitForTimeout(200);
  const h = await header(page);
  check(h.position === 'static' && h.top < 0 && h.cssHeight === '0px', 'the header scrolls away', JSON.stringify(h));
  await ctx.close();
}

await browser.close();
await site.close();
console.log(`\nwebkit: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
