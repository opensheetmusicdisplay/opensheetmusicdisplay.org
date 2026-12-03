// The keyboard check of the three demos that run in their pages (src/components/demos/InPageDemo.astro),
// in Chromium and in WebKit, against the local Worker with the real builds that sit in public/wp-content/.
// (The name is the old one: these pages framed the builds until the demos moved into the page.)
//
//   npm run check:frames                      the local build, in both engines (needs `npx playwright install webkit`)
//   npm run check:frames -- --engines=chromium   Chromium only: what CI runs (WebKit needs apt packages there)
//   node scripts/check-frames.mjs https://…   a deployed site
//
// For each of /demos/sponsors-ts-demo/, /demos/jianpu-demo/ and /demos/braille/, once the score is drawn:
//   - no iframe on the page; "Open full screen" points at the build, with the page's query string
//     after the link's own defaults, raw (nothing decoded and encoded again);
//   - with the playback panel open, no element has a positive tabindex; Tab from "Open full
//     screen" walks through the demo's controls in order (sample, Open file, zoom, the dark score
//     button, Playback and its panel, the settings, the score), every stop shows its focus, and
//     Tab leaves the demo again: no trap;
//   - a button by keyboard: Enter on zoom in and Space on zoom out change the zoom;
//   - a select by keyboard: the page size menu takes a typed choice and the score follows;
//   - a settings section (<details>) opens with Enter on its summary;
//   - the arrow keys: with the focus on a control or on the page, left and right leave the score's
//     cursor where it is and keep their default action (nothing calls preventDefault: the page
//     scrolls as usual); with the score focused they move the cursor;
//   - the playback panel (sponsors, Jianpu): Playback opens it by keyboard and says so
//     (aria-expanded); Enter and Space on its close button close it, as a mouse click does, and the
//     focus returns to Playback; the play button is named Pause while it plays; each Mute button
//     names its instrument; in annotations mode the colour swatches are buttons Enter and Space pick;
//   - embedded=1&showExportPdfControl=0&showZoomControl=0: the invisible buttons take no focus.
// Requests to other hosts are refused: nothing here needs them (the instrument sounds this site
// mirrors come from /soundfonts/). Exit code 1 on any failed check, and when fewer checks ran than
// the table makes.
import { chromium, webkit } from 'playwright';
import { startSite } from './site-server.mjs';

/** The pages, their build, and the ids the Tab order must pass in this order. */
const TOOLBAR = ['selectSample', 'open-file-btn', 'zoom-out-btn', 'zoom-in-btn'];
const DEMOS = [
  { path: '/demos/sponsors-ts-demo/', build: '/wp-content/uploads/sites/2/ts-gh-sponsors-demo/', order: [...TOOLBAR, 'dark-mode-btn', 'playback-settings-button', 'show-cursor-btn', 'selectPageSize', 'transpose', 'osmdCanvasDiv'] },
  { path: '/demos/jianpu-demo/', build: '/wp-content/uploads/sites/2/ts-jianpu-demo/', order: [...TOOLBAR, 'jianpuSwitch', 'dark-mode-btn', 'playback-settings-button', 'show-cursor-btn', 'selectPageSize', 'transpose', 'osmdCanvasDiv'] },
  { path: '/demos/braille/', build: '/wp-content/uploads/sites/2/osmd-braille-demo/', order: [...TOOLBAR, 'dark-mode-btn', 'show-cursor-btn', 'selectPageSize', 'transpose', 'braille-lyrics-checkbox', 'osmdCanvasDiv'] },
];
/** Raw: the %20 must arrive as %20, and the builds read openUrl as the text between openUrl= and &endUrl. */
const QUERY = 'openUrl=https://scores.example/a%20b.musicxml&endUrl&zoom=2';
/** Checks per page: 16, and 5 more where the build has the playback panel and annotations mode. */
const checksFor = (demo) => (demo.order.includes('playback-settings-button') ? 21 : 16);
const args = process.argv.slice(2);
const wanted = (args.find((a) => a.startsWith('--engines=')) ?? '--engines=chromium,webkit').slice(10).split(',');
const ENGINES = Object.fromEntries(Object.entries({ chromium, webkit }).filter(([name]) => wanted.includes(name)));
if (!Object.keys(ENGINES).length) throw new Error(`--engines: chromium and/or webkit, not ${wanted.join(',')}`);
/** Safari (and WebKit on a Mac) moves between links and buttons with Option+Tab only: Tab alone skips them. */
const nextStop = (engine) => (engine === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');

const site = await startSite(args.find((a) => !a.startsWith('--')));
const origin = new URL(site.base).origin;
let passed = 0;
let failed = 0;
const check = (ok, what, detail = '') => {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${detail && !ok ? `: ${detail}` : ''}`);
};

const ready = (page) =>
  page.waitForFunction(() => window.osmd?.Sheet && document.querySelector('#osmdCanvasDiv svg, #osmdCanvasDiv canvas') && document.body.style.opacity !== '0.3', null, { timeout: 60000 });
const settle = (page) => page.waitForFunction(() => document.body.style.opacity !== '0.3', null, { timeout: 60000 }).then(() => page.waitForTimeout(200));
const cursorBox = (page) =>
  page.evaluate(() => {
    const el = document.getElementById('cursorImg-0');
    return el ? `${el.style.left},${el.style.top},${el.style.display}` : null;
  });
/** The focused element: its id (or a short description), whether it is in the demo, and whether its focus shows. */
const focused = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return { id: 'body', inDemo: false, visible: false };
    const cs = getComputedStyle(el);
    const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none');
    const name = el.id || `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''}:${(el.textContent || '').trim().slice(0, 20)}`;
    return { id: name, inDemo: !!el.closest('.osmd-demo'), visible: ring, tag: el.tagName };
  });

for (const [engine, launcher] of Object.entries(ENGINES)) {
  console.log(`\n# ${engine}`);
  const browser = await launcher.launch();
  for (const demo of DEMOS) {
    const name = `${engine} ${demo.path}`;
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', reducedMotion: 'reduce' });
    await context.route('**/*', (route) => (route.request().url().startsWith(origin) ? route.continue() : route.abort()));
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));

    // 1. The page and its link, with a query string.
    await page.goto(`${site.base}${demo.path}?${QUERY}`, { waitUntil: 'domcontentloaded' });
    const link = await page.evaluate(() => {
      const a = document.querySelector('a[data-demo-open]');
      return { href: a.getAttribute('href'), own: a.dataset.demoOpen, frames: document.querySelectorAll('iframe').length };
    });
    check(link.frames === 0, `${name}: no iframe on the page`, `${link.frames}`);
    // the link is set once the demo's script has started; the page has no score to draw for this made-up address
    await page.waitForFunction((b) => document.querySelector('a[data-demo-open]').getAttribute('href').startsWith(b + '?'), demo.build, { timeout: 15000 }).catch(() => {});
    const href = await page.evaluate(() => document.querySelector('a[data-demo-open]').getAttribute('href'));
    check(href === `${demo.build}?${link.own ? `${link.own}&` : ''}${QUERY}`, `${name}: "Open full screen" carries the query string, raw, after its own defaults`, href);

    // 2. The demo as it starts.
    await page.goto(`${site.base}${demo.path}`, { waitUntil: 'load' });
    await ready(page);
    await page.waitForTimeout(500);

    // With the playback panel open (where there is one): nothing in the page jumps the Tab order.
    if (await page.$('#playback-settings-button')) {
      await page.click('#playback-settings-button');
      await page.waitForSelector('.osmd-demo .control-panel:not(.hide)', { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(300);
    }
    const positive = await page.evaluate(() => [...document.querySelectorAll('[tabindex]')].filter((e) => e.tabIndex > 0).map((e) => e.getAttribute('aria-label') || e.className));
    check(!positive.length, `${name}: no positive tabindex (nothing jumps the Tab order)`, positive.join(', '));

    // Tab order: from "Open full screen" through the demo (its playback panel open) and out of it.
    await page.focus('a[data-demo-open]');
    const stops = [];
    let left = null;
    for (let i = 0; i < 160; i++) {
      await page.keyboard.press(nextStop(engine));
      const f = await focused(page);
      if (!f.inDemo) {
        if (stops.length) {
          left = f;
          break;
        }
        continue; // "Get OSMD Extended" before the demo
      }
      stops.push(f);
    }
    const ids = stops.map((s) => s.id);
    let at = -1;
    const missing = [];
    for (const id of demo.order) {
      const i = ids.indexOf(id, at + 1);
      if (i < 0) missing.push(id);
      else at = i;
    }
    check(!missing.length, `${name}: Tab reaches the controls in order (${demo.order.length} named, ${stops.length} stops)`, `missing or out of order: ${missing.join(', ')}; got ${ids.join(' > ')}`);
    const hidden = stops.filter((s) => !s.visible).map((s) => s.id);
    check(stops.length > 0 && !hidden.length, `${name}: every stop in the demo shows its focus`, hidden.join(', '));
    check(!!left, `${name}: Tab leaves the demo again (no trap)`, `stuck after ${stops.length} stops at ${ids.at(-1)}`);
    // and back: Shift+Tab from the element after the demo lands in it
    if (left) await page.keyboard.press(`Shift+${nextStop(engine)}`);
    check(!!left && (await focused(page)).inDemo, `${name}: Shift+Tab goes back into the demo`);

    // A button by keyboard.
    const zoom = () => page.evaluate(() => document.getElementById('zoom-str-portrait').textContent.trim());
    const z0 = await zoom();
    await page.focus('#zoom-in-btn');
    await page.keyboard.press('Enter');
    await settle(page);
    const z1 = await zoom();
    await page.focus('#zoom-out-btn');
    await page.keyboard.press('Space');
    await settle(page);
    const z2 = await zoom();
    check(parseInt(z1) > parseInt(z0) && parseInt(z2) < parseInt(z1), `${name}: Enter and Space work the zoom buttons`, `${z0} > ${z1} > ${z2}`);

    // A select by keyboard: type the first letters of a choice.
    await page.focus('#selectPageSize');
    await page.keyboard.type('A4');
    await settle(page);
    const format = await page.evaluate(() => ({ value: document.getElementById('selectPageSize').value, endless: !!window.osmd.rules.PageFormat.IsUndefined }));
    check(format.value.startsWith('A4') && !format.endless, `${name}: the page size menu takes a typed choice`, JSON.stringify(format));
    await page.selectOption('#selectPageSize', 'endless');
    await settle(page);

    // A settings section opens from its summary.
    const summary = page.locator('.osmd-demo details:not([open]) > summary').first();
    const label = (await summary.textContent())?.trim();
    await summary.focus();
    await page.keyboard.press('Enter');
    check(await page.evaluate((t) => [...document.querySelectorAll('.osmd-demo details')].some((d) => d.open && d.querySelector('summary').textContent.trim() === t), label), `${name}: Enter opens the "${label}" section`);

    // Arrow keys.
    await page.click('#show-cursor-btn');
    await page.click('#reset-cursor-btn');
    await page.evaluate(() => {
      window.__arrows = [];
      window.addEventListener('keydown', (e) => (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && window.__arrows.push(e), true);
    });
    const c0 = await cursorBox(page);
    await page.focus('#zoom-in-btn');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    check((await cursorBox(page)) === c0, `${name}: arrows on a control leave the cursor alone`, `${c0} -> ${await cursorBox(page)}`);
    await page.evaluate(() => document.activeElement?.blur());
    await page.keyboard.press('ArrowRight');
    check((await cursorBox(page)) === c0, `${name}: arrows on the page leave the cursor alone`, `${c0} -> ${await cursorBox(page)}`);
    const prevented = await page.evaluate(() => window.__arrows.filter((e) => e.defaultPrevented).length);
    check(prevented === 0, `${name}: arrows outside the score keep their default action (page scrolling)`, `${prevented} prevented`);
    await page.focus('#osmdCanvasDiv');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    const c1 = await cursorBox(page);
    await page.keyboard.press('ArrowLeft');
    const c2 = await cursorBox(page);
    check(c1 !== c0 && c2 !== c1, `${name}: with the score focused, right and left move the cursor`, `${c0} -> ${c1} -> ${c2}`);
    // The playback panel (its markup is the script's; in-page-demo.ts wires its keyboard side).
    if (await page.$('#playback-settings-button')) {
      const panel = () =>
        page.evaluate(() => ({
          open: !!document.querySelector('.osmd-demo .control-panel:not(.hide)'),
          expanded: document.getElementById('playback-settings-button').getAttribute('aria-expanded'),
          focus: document.activeElement?.id || document.activeElement?.className || document.activeElement?.tagName,
        }));
      const toggle = page.locator('#playback-settings-button');
      if ((await panel()).open) await toggle.click();
      await toggle.focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);
      const opened = await panel();
      await page.focus('.osmd-demo .close-playback');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);
      const closedByEnter = await panel();
      await toggle.focus();
      await page.keyboard.press('Space');
      await page.waitForTimeout(300);
      await page.focus('.osmd-demo .close-playback');
      await page.keyboard.press('Space');
      await page.waitForTimeout(300);
      const closedBySpace = await panel();
      check(
        opened.open && opened.expanded === 'true' && !closedByEnter.open && closedByEnter.expanded === 'false' && closedByEnter.focus === 'playback-settings-button' && !closedBySpace.open && closedBySpace.focus === 'playback-settings-button',
        `${name}: Playback opens the panel by keyboard (aria-expanded), Enter and Space on its close button close it and the focus returns to Playback`,
        JSON.stringify({ opened, closedByEnter, closedBySpace }),
      );
      await toggle.click();
      await page.waitForTimeout(300);
      await page.click('.osmd-demo .close-playback');
      await page.waitForTimeout(300);
      const closedByMouse = await panel();
      check(!closedByMouse.open && closedByMouse.focus === 'playback-settings-button', `${name}: a mouse click on the close button closes it too, the focus on Playback`, JSON.stringify(closedByMouse));
      // Play says Pause while it plays.
      await toggle.click();
      await page.waitForTimeout(300);
      const label = () => page.evaluate(() => document.querySelector('.osmd-demo .playpause-button').getAttribute('aria-label'));
      const l0 = await label();
      await page.focus('.osmd-demo .playpause-button');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
      const l1 = await label();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
      const l2 = await label();
      check(l0 === 'Play' && l1 === 'Pause' && l2 === 'Play', `${name}: the play button is named Play, Pause while playing`, `${l0} > ${l1} > ${l2}`);
      // Each Mute button names its instrument.
      await page.locator('.osmd-demo .control-panel .mdc-tab').nth(1).click();
      await page.waitForTimeout(300);
      const mutes = await page.evaluate(() => [...document.querySelectorAll('.osmd-demo .volume-toolbar .mute-button')].map((b) => [b.getAttribute('aria-label'), b.parentElement.querySelector('label')?.textContent.trim()]));
      check(mutes.length >= 2 && mutes.every(([l, n]) => n && l === `Mute ${n}`), `${name}: each Mute button names its instrument`, JSON.stringify(mutes));
      // Annotations mode: the colour swatches are buttons that Enter and Space work.
      await page.evaluate(() => document.querySelectorAll('.osmd-demo details').forEach((d) => (d.open = true)));
      await page.click('#start-annotations-btn');
      await page.waitForFunction(() => window.osmd.annotationsModeOn === true && document.querySelector('.osmd-demo .color-swatch'), null, { timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(500);
      const swatch = async (n, key) => {
        const s = page.locator('.osmd-demo .color-swatch').nth(n);
        await s.focus();
        await page.keyboard.press(key);
        await page.waitForTimeout(200);
        return s.evaluate((e) => ({ role: e.getAttribute('role'), focused: document.activeElement === e, selected: e.classList.contains('selected') }));
      };
      const byEnter = await swatch(2, 'Enter').catch((e) => ({ error: e.message.split('\n')[0] }));
      const bySpace = await swatch(3, ' ').catch((e) => ({ error: e.message.split('\n')[0] }));
      check(byEnter.role === 'button' && byEnter.focused && byEnter.selected && bySpace.focused && bySpace.selected, `${name}: annotations mode: the colour swatches take the focus and Enter or Space picks one`, JSON.stringify({ byEnter, bySpace }));
      await page.click('#stop-annotations-btn').catch(() => {});
    }

    // embedded=1 with two of its controls switched off: the invisible ones take no focus.
    await page.goto(`${site.base}${demo.path}?embedded=1&showExportPdfControl=0&showZoomControl=0`, { waitUntil: 'load' });
    await ready(page);
    await page.focus('a[data-demo-open]');
    const reached = new Set();
    for (let i = 0; i < 160; i++) {
      await page.keyboard.press(nextStop(engine));
      const f = await focused(page);
      if (f.id === 'body' || (!f.inDemo && reached.size)) break;
      if (f.inDemo) reached.add(f.id);
    }
    const hiddenReached = ['zoom-out-btn-optional', 'zoom-in-btn-optional', 'print-pdf-btn-optional'].filter((id) => reached.has(id));
    check(!hiddenReached.length && reached.has('selectPageSize-optional'), `${name}: embedded=1 without zoom and PDF: their invisible buttons take no focus, the page size menu does`, `reached ${hiddenReached.join(', ') || 'none of them'}; page size menu ${reached.has('selectPageSize-optional')}`);

    check(!errors.length, `${name}: no JavaScript error`, errors.join(' | '));
    await context.close();
  }
  await browser.close();
}
await site.close();
const expected = Object.keys(ENGINES).length * DEMOS.reduce((n, d) => n + checksFor(d), 0);
console.log(`\ndemo keyboard: ${passed} passed, ${failed} failed`);
if (passed + failed !== expected && !failed) {
  console.log(`FAIL ${passed + failed} checks ran, the table makes ${expected}`);
  process.exit(1);
}
process.exit(failed ? 1 : 0);
