// Whole-site checks in headless Chromium, over the pages of the build (scripts/site-server.mjs):
//
//   npm run check:axe      axe-core, WCAG 2.2 AA, light and dark, at 1280, 375 and 1440 px,
//                          with the language menu closed and open: 0 violations to pass (on the
//                          demo pages, with the build's score drawn)
//   npm run check:layout   no horizontal scroll at 320, 375, 768, 1024, 1280 and 1440 px, menu closed
//                          and open: the page's scrollWidth against its clientWidth, plus every
//                          element that passes the viewport's edge without a scrolling box
//                          around it, so a failure names its culprit
//   Both also check, on every page and width, that the header shows the right menu: the inline
//   one from 1440 px, the second row below it.
//
// What runs by default (the set CI runs), and what `--all` adds:
//   - Every English page (and every page outside a language folder): everything above.
//   - Pages in the other nine languages (/<lang>/...): the full set above on the samples. A language's
//     samples are the first page in address order of every second template of src/i18n/pages.mjs,
//     alternating by language (template i in language j when i + j is even), so every template is
//     fully checked in four or five of the nine languages and every language on about half of its
//     templates; the home page and the missing-page answer /<lang>/no-such-page/ are samples in every
//     language, and where a language's demo template is a sample, the sponsors demo is the page.
//     On every other page of those languages, CI runs the layout check only, at 320 and 375 px with
//     the language menu closed (where long words overflow), and no axe.
//     So CI skips: axe, and the layout at 768, 1024, 1280 and 1440 px and with the menu open, on
//     about half of each language's templates (each template is fully checked in four or five
//     languages); and the demo pages' acted states (settings open, playback panel, annotations)
//     in the other languages, which run in English only.
//   - `--all` (or CHECK_ALL=1): the full set on every page in every language, the acted demo states
//     included. Run it locally before a release, since CI does not: at about 450 pages it takes about twice as long as the CI set.
//
//   npm run check:axe -- --all    npm run check:layout -- --all
//
// A page filter, for a translator who wants to check only their own pages: CHECK_ONLY=<prefix>[,<prefix>...]
// or --only=<prefix>[,<prefix>...] (addresses start with a prefix), for example
//   CHECK_ONLY=/pl/ npm run check:layout       npm run check:axe -- --only=/de/,/fr/
// Which pages are a language's samples and which get the narrow check alone is decided on the full
// page list, exactly as without the filter, and only then filtered, so the filtered pages get what
// CI runs on them (add --all for everything at every width). The page behind the login and the demo
// pages' acted states run only if their address matches a prefix, and the expected counts follow the
// filtered list. The first and the last line of the output say that a filter is on, so a filtered run
// is not mistaken for the whole-site check. A filter that matches no page exits with code 2.
//
// A deployed site instead of the local build: node scripts/check-site.mjs axe https://<address>
// (the page list still comes from the local dist/, without the page behind the login). Requests to other hosts are blocked, so the
// checks run offline and leave nothing in anyone's statistics.
//
// Exit code 1 on any finding, and on any sign that work was skipped: a page that doesn't answer
// 200 (the missing-page address 404), a JavaScript error on a page, a language menu that doesn't
// open, or fewer audits or runs than the page list makes. axe's "incomplete" results (what it
// could not decide, such as text on the score's SVG) are counted per rule and printed, not failed.
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { builtPages, startSite, expectedLoginPages } from './site-server.mjs';
import { translatablePages, otherLanguages } from '../src/i18n/pages.mjs';

const args = process.argv.slice(2);
const ALL = args.includes('--all') || process.env.CHECK_ALL === '1';
const [mode, baseArg] = args.filter((a) => !a.startsWith('--'));
const onlyArg = args.find((a) => a.startsWith('--only='))?.slice('--only='.length) ?? process.env.CHECK_ONLY ?? '';
const ONLY = onlyArg.split(',').map((s) => s.trim()).filter(Boolean);
/** True for a page the filter lets through (every page without a filter). */
const inScope = (path) => !ONLY.length || ONLY.some((prefix) => path.startsWith(prefix));
if (mode !== 'axe' && mode !== 'layout') {
  console.error('usage: node scripts/check-site.mjs axe|layout [base URL] [--all] [--only=<prefix>[,<prefix>...]]');
  process.exit(2);
}
const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const WIDTHS = [320, 375, 768, 1024, 1280, 1440];
// Axe: light and dark at these widths. 1440 px is where the header's inline menu starts.
const AXE_WIDTHS = [1280, 375, 1440];
const INLINE_MENU_FROM = 1440;

// The page behind the login (/demos/ai-accompaniment/) is audited too while the AI demo is switched
// on (src/switches.mjs): the local Worker starts with the demo on, test login values and the demo's
// schema, and every browser context gets the credentials. Switched off, the page is not built and
// there is nothing behind a login. A deployed site has no login to give, so there the page stays out.
const LOGIN_PAGES = expectedLoginPages();
const site = await startSite(baseArg, { login: LOGIN_PAGES.length > 0 });
const origin = new URL(site.base).origin;
const pages = builtPages({ withLogin: !!site.login });
// Each language's missing-page answer (dist/<lang>/404.html, scripts/language-404.mjs) once.
for (const l of otherLanguages) if (existsSync(new URL(`../dist/${l}/404.html`, import.meta.url))) pages.push(`/${l}/no-such-page/`);

/** The language folder a page is in, or null (English, and everything outside one). */
const languageOf = (path) => otherLanguages.find((l) => path.startsWith(`/${l}/`)) ?? null;
const templateOf = new Map(translatablePages().map((p) => [p.path, p.template]));
/** A page's template (src/i18n/pages.mjs), by its English path. */
const template = (path, lang) => {
  const base = path.slice(lang.length + 1);
  return base === '/no-such-page/' ? 'not-found' : (templateOf.get(base) ?? `other:${base}`);
};
/**
 * The samples: per language and template, the first page in address order; for the demo pages,
 * the sponsors demo where the language has it (the demo with the most controls to check).
 * A language gets samples on every second template, alternating by language: template i (in the
 * order of src/i18n/pages.mjs) is a sample in language j (in the order of otherLanguages) when
 * i + j is even, so each template is fully checked in four or five of the nine languages. The home
 * page (the frame every page shares) and the missing-page answer are samples in every language.
 */
const PREFERRED_SAMPLES = ['/demos/sponsors-ts-demo/'];
const ALWAYS_SAMPLES = ['home', 'not-found'];
const templateOrder = [...new Set(translatablePages().map((p) => p.template))];
const isSampleTemplate = (tmpl, lang) => {
  if (ALWAYS_SAMPLES.includes(tmpl)) return true;
  if (!templateOrder.includes(tmpl)) templateOrder.push(tmpl);
  return (templateOrder.indexOf(tmpl) + otherLanguages.indexOf(lang)) % 2 === 0;
};
const samples = new Set();
{
  const seen = new Set();
  const preferred = (path) => (PREFERRED_SAMPLES.includes(path.slice((languageOf(path)?.length ?? -1) + 1)) ? 0 : 1);
  for (const path of [...pages].sort((a, b) => preferred(a) - preferred(b) || (a < b ? -1 : a > b ? 1 : 0))) {
    const lang = languageOf(path);
    if (!lang) continue;
    const key = `${lang} ${template(path, lang)}`;
    if (!seen.has(key) && isSampleTemplate(template(path, lang), lang)) {
      seen.add(key);
      samples.add(path);
    }
  }
}
/** The pages that get everything: all of them with --all, else English and the samples. */
const fullUnfiltered = pages.filter((p) => ALL || !languageOf(p) || samples.has(p));
/** CI only: the other languages' pages that get the narrow layout check alone. */
const narrowUnfiltered = pages.filter((p) => !fullUnfiltered.includes(p));
// The filter comes after the decision above, which was made on the whole page list.
const full = fullUnfiltered.filter(inScope);
const narrowOnly = narrowUnfiltered.filter(inScope);
const filterNote = ONLY.length ? `FILTER ON (${ONLY.join(', ')}): ${full.length + narrowOnly.length} of ${pages.length} pages checked, not the whole site` : '';
if (ONLY.length) {
  console.log(filterNote);
  if (!full.length && !narrowOnly.length) {
    console.error(`no page starts with ${ONLY.join(' or ')}`);
    await site.close();
    process.exit(2);
  }
}
const NARROW = [320, 375];
console.log(
  ALL
    ? `--all: every check on all ${full.length} pages`
    : `CI set: every check on ${full.length} pages (${ONLY.length ? `${full.filter((p) => samples.has(p)).length} samples, every second template per language, and English pages` : `English and ${samples.size} samples, every second template per language`}); ` +
        `layout at ${NARROW.join('/')} px, menu closed, on the other ${narrowOnly.length}; --all checks everything`
);
const browser = await chromium.launch();
const pageErrors = [];
const blocked = new Set();
/** Signs that a check skipped work: each one fails the run. */
const problems = [];
const isNotFound = (path) => path.endsWith('/no-such-page/');
// CHECK_THROTTLE=4 slows every page's CPU down 4 times (Chromium's CPU throttling), to look like a
// slow CI runner. Off by default.
const THROTTLE = Number(process.env.CHECK_THROTTLE) || 1;

// Two ways a run ends with a report instead of the CI job being cancelled without a word:
// a watchdog (no page opened or closed for STALL_MS: a frozen renderer) and an overall deadline
// (CHECK_DEADLINE_MIN minutes, 22 by default; CI sets 35, under its job limit of 40). Both print the progress so far,
// the pages in flight (with scheme and width) and the problems recorded so far, and exit 1.
// A single stuck page gets a second try before that (`visit`).
const STALL_MS = 4 * 60 * 1000;
const DEADLINE_MIN = Number(process.env.CHECK_DEADLINE_MIN) || 22;
const startedAt = Date.now();
const inflight = new Map();
const progress = [];
let lastProgress = Date.now();
let longestGap = 0;
/** Prints a progress line at once and keeps it for the report of an aborted run. */
function say(line) {
  const t = `[${Math.round((Date.now() - startedAt) / 1000)} s] ${line}`;
  progress.push(t);
  console.log(t);
}
function touch() {
  longestGap = Math.max(longestGap, Date.now() - lastProgress);
  lastProgress = Date.now();
}
function abort(reason) {
  console.log(`FAIL ${reason}`);
  console.log(`pages in flight: ${[...inflight.values()].join('; ') || 'none'}`);
  console.log(`progress so far:\n${progress.map((l) => `  ${l}`).join('\n') || '  none'}`);
  const found = [...new Set([...problems, ...[...inflight.keys()].flatMap((page) => page._problems ?? [])])];
  console.log(`problems so far: ${found.length}`);
  for (const p of found.slice(0, 20)) console.log(`FAIL ${p}`);
  process.exit(1);
}
setInterval(() => {
  if (Date.now() - lastProgress >= STALL_MS) abort(`no page opened or closed for ${STALL_MS / 60000} minutes`);
  if (Date.now() - startedAt >= DEADLINE_MIN * 60000) abort(`the run passed its deadline of ${DEADLINE_MIN} minutes (CHECK_DEADLINE_MIN)`);
}, 5000).unref();

async function newContext({ scheme = 'light', width = 1280, height = 800 } = {}) {
  const context = await browser.newContext({
    colorScheme: scheme,
    viewport: { width, height },
    locale: 'en-US',
    reducedMotion: 'reduce',
    ...(site.login ? { httpCredentials: { ...site.login, origin } } : {}),
  });
  context._label = `${scheme} ${width}px`;
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(origin) || url.startsWith('data:') || url.startsWith('blob:')) return route.continue();
    blocked.add(new URL(url).host);
    return route.abort();
  });
  return context;
}

/** True once the demo's score is drawn and settled in the page's mode (60 s at most). */
const demoDrawn = (page) =>
  page
    .waitForFunction(
      () => window.osmd?.Sheet && document.querySelector('#osmdCanvasDiv svg, #osmdCanvasDiv canvas') && document.body.style.opacity !== '0.3' && window.osmd.EngravingRules.DarkModeEnabled === (document.documentElement.dataset.theme === 'dark'),
      null,
      { timeout: 60000 },
    )
    .then(() => true, () => false);

/**
 * Waits until the page is quiet before a click is tried again: the network idle, a demo's score
 * drawn, fonts loaded, and the main thread answering two animation frames in a row.
 */
async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  if (await page.$('.osmd-demo')) await demoDrawn(page);
  await page
    .evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))))
    .catch(() => {});
  await page.waitForTimeout(500);
}

/**
 * Runs `action`; if it throws (a click that timed out on a slow machine), waits for the page to
 * settle and runs it once more. The second error is thrown. A retry is counted and printed at the
 * end, so a flaky page shows up in the log although the run passes.
 */
const retried = [];
async function withOneRetry(page, where, action) {
  try {
    return await action();
  } catch (first) {
    retried.push(`${where}: ${String(first.message || first).split('\n')[0]}`);
    await settle(page);
    return action();
  }
}

/** What a page is doing, for the report when it gets stuck. */
const step = (page, name) => {
  page._step = name;
};

/** The page's problems count when it closes; those of a page given up on (`visit`) don't. */
async function open(context, path) {
  const page = await context.newPage();
  touch();
  page._problems = [];
  step(page, 'loading');
  inflight.set(page, `${path} (${context._label ?? ''})`);
  page.on('close', () => {
    inflight.delete(page);
    if (!page._givenUp) problems.push(...page._problems);
    touch();
  });
  if (THROTTLE > 1) await (await context.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: THROTTLE });
  page.on('pageerror', (e) => pageErrors.push(`${path}: ${String(e).slice(0, 200)}`));
  const response = await page.goto(site.base + path, { waitUntil: 'load' });
  const status = response?.status();
  const expected = isNotFound(path) ? 404 : 200;
  if (status !== expected) page._problems.push(`${path} answered ${status}, not ${expected}`);
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  // The score demo draws when it scrolls into view: bring every lazy part in once.
  step(page, 'scrolling through');
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  // The score demos of the other pages (src/components/ScoreDemo.astro) load and draw OSMD once
  // an IntersectionObserver sees them (300 px margin); until they are done the main thread is
  // busy. Each one is scrolled into view, given a frame for the observer, and waited for until
  // its status line is hidden (the score is drawn): 20 s for the page in total. Then back to the top.
  const demos = await page.locator('[data-score-demo]').count();
  if (demos) {
    const deadline = Date.now() + 20000;
    let drawn = true;
    for (let i = 0; i < demos; i++) {
      const demo = page.locator('[data-score-demo]').nth(i);
      await demo.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {});
      step(page, 'waiting for two animation frames');
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      step(page, 'waiting for the score demo');
      const left = Math.max(1000, deadline - Date.now());
      const ok = await page
        .waitForFunction((n) => document.querySelectorAll('[data-score-demo] [data-status]')[n]?.hidden === true, i, { timeout: left })
        .then(() => true, () => false);
      if (!ok) drawn = false;
    }
    await page.evaluate(() => scrollTo(0, 0));
    if (!drawn) page._problems.push(`${context._label} ${path}: the score demo was not drawn`);
    await page.waitForTimeout(300);
  }
  // A demo build running in the page (src/components/demos/InPageDemo.astro): audit it with its
  // score drawn and settled in the page's mode, not halfway through loading.
  if (await page.$('.osmd-demo')) {
    if (!(await demoDrawn(page))) page._problems.push(`${path}: the demo's score was not drawn`);
    await page.waitForTimeout(300);
  }
  step(page, 'being checked');
  return { page, status };
}

/**
 * Opens `path`, runs `work({ page, status })` and returns its result. Now and then a page stops
 * answering on a CI runner (about one run in thirteen in December 2026, each time a home page at
 * 320 px, with no fault found in the page), and page.evaluate() has no time limit. So a page gets
 * PAGE_LIMIT_MS, then it is given up on with what it found, and checked once more in a fresh
 * context. Stuck twice is a problem that names the page. `run` is { options, context }.
 */
const PAGE_LIMIT_MS = 2 * 60 * 1000;
const stuck = [];
const within = (ms, promise) => {
  let timer;
  return Promise.race([promise, new Promise((done) => (timer = setTimeout(done, ms, 'too late')))]).finally(() => clearTimeout(timer));
};
async function visit(run, path, work) {
  for (const attempt of ['first', 'second']) {
    const { context } = run;
    const attemptDone = (async () => {
      const opened = await open(context, path);
      const result = await work(opened);
      step(opened.page, 'closing');
      await opened.page.close();
      return { result };
    })();
    attemptDone.catch(() => {}); // a page given up on rejects later, when it closes
    const outcome = await within(PAGE_LIMIT_MS, attemptDone);
    if (outcome !== 'too late') return outcome.result;
    const where = `${context._label} ${path}`;
    for (const page of context.pages()) {
      page._givenUp = true;
      const answer = await within(3000, page.evaluate(() => `still runs scripts, ${document.visibilityState}`).catch((e) => String(e.message).split('\n')[0]));
      const note = `${where}: stuck while ${page._step}, ${attempt} try (${answer === 'too late' ? 'runs no scripts either' : answer})`;
      say(note);
      stuck.push(note);
    }
    await within(10000, context.close().catch(() => {}));
    run.context = await newContext(run.options);
    if (attempt === 'second') problems.push(`${where}: got stuck twice, ${PAGE_LIMIT_MS / 60000} minutes each`);
  }
}

/** Opens the language menu, the one part of every page that axe and the layout miss while closed. */
async function openMenu(page, where) {
  const summary = page.locator('details[data-language-menu] > summary').first();
  let open = false;
  if (await summary.count()) {
    // A real click on the summary. A click that times out (the page busy or still moving on a
    // slow machine) is tried once more after the page has settled; a second failure is a problem
    // that names the page, and the run goes on.
    const click = async () => {
      const t0 = Date.now();
      await summary.click();
      if (process.env.CHECK_TRACE && Date.now() - t0 > 2000) console.log(`TRACE slow click ${Date.now() - t0} ms ${where}`);
      await page.waitForTimeout(100);
      return page.evaluate(() => document.querySelector('details[data-language-menu]').open);
    };
    try {
      open = await withOneRetry(page, `${where} (language menu)`, click);
    } catch (e) {
      page._problems.push(`${where}: the language menu could not be clicked, twice: ${String(e.message || e).split('\n')[0]}`);
      return false;
    }
  }
  if (!open) page._problems.push(`${where}: the language menu did not open`);
  return open;
}

/**
 * The header has two menus (src/components/Header.astro): the inline one, shown from 1440 px, and
 * the second row, shown below it. Records a problem when the one that shows is the wrong one.
 */
async function checkHeaderMenu(page, width, where) {
  const shown = await page.evaluate(() => [...document.querySelectorAll('header nav')].map((n) => getComputedStyle(n).display !== 'none'));
  const [inline, row] = shown;
  const wantInline = width >= INLINE_MENU_FROM;
  if (shown.length !== 2) page._problems.push(`${where}: ${shown.length} header menus, expected 2 (the inline menu and the second row)`);
  else if (inline !== wantInline || row === wantInline) {
    page._problems.push(`${where}: the wrong header menu shows: inline menu ${inline ? 'visible' : 'hidden'}, second row ${row ? 'visible' : 'hidden'}; at ${width} px the ${wantInline ? 'inline menu' : 'second row'} should show`);
  }
}

async function pool(items, size, fn) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await fn(items[next++]);
    })
  );
}

/** axe on the page, or on the part `selector` names. */
async function axeRun(page, selector) {
  if (!(await page.evaluate(() => 'axe' in window))) await page.addScriptTag({ content: axeSource });
  return page.evaluate(async ([tags, selector]) => {
    const context = selector ? { include: [[selector]] } : document;
    const r = await window.axe.run(context, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations', 'incomplete'] });
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.map((n) => `${n.target.join(' ')}: ${(n.failureSummary || '').split('\n').slice(0, 2).join(' ')}`),
      })),
      incomplete: r.incomplete.map((v) => ({ id: v.id, nodes: v.nodes.length })),
    };
  }, [AXE_TAGS, selector]);
}

/**
 * The demo pages once more, in the states a visitor reaches by acting: the parts the build's script
 * generates only then are not on the page before (src/components/demos/InPageDemo.astro). Each
 * state is set on a fresh page with its score drawn: every settings section open; the playback
 * panel open on each of its tabs; annotations mode started on the sample that has annotation
 * layers. A state the page doesn't have (the Braille build has no playback) is not counted.
 */
const DEMO_PAGES = ['/demos/sponsors-ts-demo/', '/demos/jianpu-demo/', '/demos/braille/'];
/** The states each demo page has: the Braille build has no playback panel and no annotations. */
const DEMO_STATE_COUNT = { '/demos/sponsors-ts-demo/': 4, '/demos/jianpu-demo/': 4, '/demos/braille/': 1 };
/** The demo pages whose acted states are checked: English, and with --all every language's. */
const demoPages = () =>
  pages.filter((p) => {
    const lang = languageOf(p);
    const base = lang ? p.slice(lang.length + 1) : p;
    return DEMO_PAGES.includes(base) && (ALL || !lang) && inScope(p);
  });
const expectedStates = () =>
  demoPages().reduce((n, p) => n + DEMO_STATE_COUNT[languageOf(p) ? p.slice(languageOf(p).length + 1) : p], 0);
const demoSettle = (page) => page.waitForFunction(() => document.body.style.opacity !== '0.3', null, { timeout: 60000 });
const DEMO_STATES = [
  {
    name: 'settings open',
    applies: async () => true,
    set: (page) => page.evaluate(() => document.querySelectorAll('.osmd-demo details').forEach((d) => (d.open = true))),
  },
  ...[0, 1].map((tab) => ({
    name: `playback panel, tab ${tab + 1}`,
    applies: async (page) => !!(await page.$('#playback-settings-button')),
    set: async (page) => {
      await page.click('#playback-settings-button');
      await page.waitForSelector('.osmd-demo .control-panel:not(.hide) .mdc-tab', { timeout: 10000 });
      await page.locator('.osmd-demo .control-panel .mdc-tab').nth(tab).click();
      await page.waitForTimeout(500);
    },
  })),
  {
    name: 'annotations mode',
    applies: async (page) => !!(await page.$('#start-annotations-btn')),
    set: async (page) => {
      const value = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value).find((v) => /Beethoven_AnDieFerneGeliebte\.xml/.test(v)));
      await page.selectOption('#selectSample', value);
      await demoSettle(page);
      await page.evaluate(() => document.querySelectorAll('.osmd-demo details').forEach((d) => (d.open = true)));
      await page.click('#start-annotations-btn');
      await page.waitForFunction(() => window.osmd.annotationsModeOn === true && document.querySelector('.osmd-demo .annotation-menu'), null, { timeout: 30000 });
      await page.waitForTimeout(1000);
    },
  },
];
/** Runs `fn(page, label)` on each demo page in each state that applies, in `context`. Returns the count. */
async function forDemoStates(context, where, fn) {
  let n = 0;
  for (const path of demoPages()) {
    for (const state of DEMO_STATES) {
      // A state is set on a fresh page. If setting it throws (a click that timed out on a slow
      // machine), the page is closed, opened anew and settled, and the state set once more: a
      // half-set state (a panel already toggled) is never clicked again.
      for (let attempt = 1; attempt <= 2; attempt++) {
        const { page } = await open(context, path);
        try {
          if (attempt === 2) await settle(page);
          if (!(await state.applies(page))) break;
          await state.set(page);
          await fn(page, `${path} (${state.name})`);
          n++;
          break;
        } catch (e) {
          const line = String(e.message || e).split('\n')[0];
          if (attempt === 1) retried.push(`${where} ${path} (${state.name}): ${line}`);
          else problems.push(`${where} ${path} (${state.name}): could not set the state, twice: ${line}`);
        } finally {
          await page.close();
        }
      }
    }
  }
  return n;
}

async function axeMode() {
  const runs = ['light', 'dark'].flatMap((scheme) => AXE_WIDTHS.map((width) => ({ scheme, width })));
  // The demo states keep their own, smaller list.
  const stateRuns = ['light', 'dark'].flatMap((scheme) => [1280, 375].map((width) => ({ scheme, width })));
  const findings = [];
  const incomplete = new Map();
  let audits = 0;
  await pool(runs, 4, async (run) => {
    const options = { ...run, height: run.width === 375 ? 812 : 800 };
    const window = { options, context: await newContext(options) };
    const t0 = Date.now();
    for (const path of full) {
      const audit = async ({ page, status }) => {
        const results = [];
        await checkHeaderMenu(page, run.width, `${run.scheme} ${run.width}px ${path}`);
        // The whole page with the menu closed, then the open menu itself: its list covers part of
        // the page, which axe would otherwise count against the targets under it.
        for (const state of ['menu closed', 'menu open']) {
          if (state === 'menu open' && !(await openMenu(page, `${run.scheme} ${run.width}px ${path}`))) continue;
          results.push({ status, state, ...(await axeRun(page, state === 'menu open' ? 'details[data-language-menu]' : undefined)) });
        }
        return results;
      };
      for (const { status, state, violations, incomplete: undecided } of (await visit(window, path, audit)) ?? []) {
        audits++;
        for (const v of violations) findings.push({ ...run, path, status, state, ...v });
        for (const v of undecided) incomplete.set(v.id, (incomplete.get(v.id) ?? 0) + v.nodes);
      }
    }
    await window.context.close();
    say(`axe ${run.scheme} ${run.width}px: ${full.length} pages done in ${Math.round((Date.now() - t0) / 1000)} s`);
  });
  console.log(
    `axe (${AXE_TAGS.join(', ')}): ${full.length} pages x light/dark x ${AXE_WIDTHS.join('/')} px x menu closed/open = ${audits} audits, ` +
      `${findings.length} violations` +
      (narrowOnly.length ? ` (CI set: ${narrowOnly.length} pages of the other languages not audited; --all audits them)` : '')
  );
  // The demo pages in the states a visitor reaches by acting (DEMO_STATES), counted on their own.
  say('axe demo states: start');
  const stateFindings = [];
  let stateAudits = 0;
  await pool(stateRuns, 4, async (run) => {
    const context = await newContext({ ...run, height: run.width === 375 ? 812 : 800 });
    const n = await forDemoStates(context, `${run.scheme} ${run.width}px`, async (page, label) => {
      const result = await axeRun(page);
      for (const v of result.violations) stateFindings.push({ ...run, path: label, status: 200, state: 'acted', ...v });
      for (const v of result.incomplete) incomplete.set(v.id, (incomplete.get(v.id) ?? 0) + v.nodes);
    });
    stateAudits += n;
    await context.close();
  });
  say(`axe demo states: end, ${stateAudits} audits`);
  console.log(
    `axe, demo states (${DEMO_STATES.map((s) => s.name).join('; ')}): light/dark x 1280/375 px = ${stateAudits} audits, ${stateFindings.length} violations`
  );
  if (stateAudits !== stateRuns.length * expectedStates()) problems.push(`${stateAudits} demo state audits, expected ${stateRuns.length * expectedStates()}`);
  findings.push(...stateFindings);
  const expected = runs.length * full.length * 2;
  if (audits !== expected) problems.push(`${audits} axe audits, expected ${expected}`);
  const undecided = [...incomplete].sort((a, b) => b[1] - a[1]);
  console.log(
    `axe incomplete (needs a person, not failed): ${undecided.length ? undecided.map(([id, n]) => `${id} ${n} nodes`).join(', ') : 'none'}`
  );
  for (const f of findings) {
    console.log(`\nFAIL ${f.scheme} ${f.width}px ${f.path} (${f.state}): ${f.id} (${f.impact}) ${f.help}`);
    for (const n of f.nodes.slice(0, 6)) console.log(`  - ${n}`);
  }
  return findings.length === 0;
}

/** In the page: how wide it scrolls, and every element past the viewport's edge with no scrolling box around it. */
function overflow() {
  const vw = document.documentElement.clientWidth;
  const describe = (el) => {
    const box = el.getBoundingClientRect();
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
    return `${el.tagName.toLowerCase()}${id}${cls} [${Math.round(box.left)}..${Math.round(box.right)}] "${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
  };
  // Inside a box that scrolls or clips sideways (the phone nav, the comparison table).
  const clipped = (el) => {
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      if (getComputedStyle(a).overflowX !== 'visible') return true;
    }
    return false;
  };
  const offenders = [];
  for (const el of document.body.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (el.closest('.sr-only')) continue;
    if (el.closest('details:not([open]) > :not(summary)')) continue; // a closed menu's list
    const box = el.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue;
    if ((box.right > vw + 0.5 || box.left < -0.5) && !clipped(el)) offenders.push(describe(el));
  }
  return { scrollWidth: document.documentElement.scrollWidth, clientWidth: vw, offenders: offenders.slice(0, 10) };
}

async function layoutMode() {
  const findings = [];
  let runs = 0;
  let narrowRuns = 0;
  await pool(WIDTHS, 3, async (width) => {
    const options = { width, height: 800 };
    const window = { options, context: await newContext(options) };
    const t0 = Date.now();
    const here = NARROW.includes(width) ? [...full, ...narrowOnly] : full;
    for (const path of here) {
      // CI set: the other languages' non-sample pages, menu closed only.
      const whole = full.includes(path);
      const measure = async ({ page }) => {
        const results = [];
        await checkHeaderMenu(page, width, `${width}px ${path}`);
        for (const state of whole ? ['menu closed', 'menu open'] : ['menu closed']) {
          if (state === 'menu open' && !(await openMenu(page, `${width}px ${path}`))) continue;
          results.push({ state, ...(await page.evaluate(overflow)) });
        }
        return results;
      };
      for (const r of (await visit(window, path, measure)) ?? []) {
        if (whole) runs++;
        else narrowRuns++;
        if (r.scrollWidth > r.clientWidth || r.offenders.length) findings.push({ width, path, ...r });
      }
    }
    await window.context.close();
    say(`layout ${width}px: ${here.length} pages done in ${Math.round((Date.now() - t0) / 1000)} s`);
  });
  console.log(
    `layout: ${full.length} pages x ${WIDTHS.join('/')} px x menu closed/open = ${runs} runs` +
      (narrowOnly.length ? `, plus ${narrowOnly.length} pages of the other languages x ${NARROW.join('/')} px, menu closed = ${narrowRuns} runs` : '') +
      `; ${findings.length} with horizontal overflow`
  );
  const expected = WIDTHS.length * full.length * 2;
  if (runs !== expected) problems.push(`${runs} layout runs, expected ${expected}`);
  if (narrowRuns !== NARROW.length * narrowOnly.length) problems.push(`${narrowRuns} narrow layout runs, expected ${NARROW.length * narrowOnly.length}`);
  // The demo pages in the states a visitor reaches by acting (DEMO_STATES), with 414 px (a large
  // phone) added: the playback panel and the annotations menu exist only then.
  const STATE_WIDTHS = [320, 375, 414, 768, 1280];
  say('layout demo states: start');
  let stateRuns = 0;
  const stateFindings = [];
  await pool(STATE_WIDTHS, 3, async (width) => {
    const context = await newContext({ width, height: 800 });
    const n = await forDemoStates(context, `${width}px`, async (page, label) => {
      const r = await page.evaluate(overflow);
      if (r.scrollWidth > r.clientWidth || r.offenders.length) stateFindings.push({ width, path: label, state: 'acted', ...r });
    });
    stateRuns += n;
    await context.close();
  });
  say(`layout demo states: end, ${stateRuns} runs`);
  console.log(`layout, demo states: ${STATE_WIDTHS.join('/')} px = ${stateRuns} runs, ${stateFindings.length} with horizontal overflow`);
  if (stateRuns !== STATE_WIDTHS.length * expectedStates()) problems.push(`${stateRuns} demo state layout runs, expected ${STATE_WIDTHS.length * expectedStates()}`);
  findings.push(...stateFindings);
  for (const f of findings) {
    console.log(`\nFAIL ${f.width}px ${f.path} (${f.state}): scrollWidth ${f.scrollWidth} > clientWidth ${f.clientWidth}`);
    for (const o of f.offenders) console.log(`  past the edge: ${o}`);
  }
  return findings.length === 0;
}

let ok = false;
try {
  ok = await (mode === 'axe' ? axeMode() : layoutMode());
} finally {
  await browser.close();
  await site.close();
}
if (site.login && !LOGIN_PAGES.every((l) => pages.some((p) => p.startsWith(l)))) problems.push('a page behind the login is not in the audited list');
console.log(`pages behind the login: ${site.login ? pages.filter((p) => inScope(p) && LOGIN_PAGES.some((l) => p.startsWith(l))).join(', ') : LOGIN_PAGES.length ? 'left out (deployed site)' : 'none (the AI demo is switched off)'}`);
console.log(`blocked requests to other hosts: ${blocked.size ? [...blocked].join(', ') : 'none'}`);
for (const e of new Set(pageErrors)) problems.push(`JavaScript error on ${e}`);
console.log(`longest gap without a page opening or closing: ${Math.round(Math.max(longestGap, Date.now() - lastProgress) / 1000)} s; total ${Math.round((Date.now() - startedAt) / 1000)} s`);
console.log(`slow clicks that worked on the second try: ${retried.length}`);
for (const r of [...new Set(retried)].slice(0, 20)) console.log(`  retried ${r}`);
console.log(`pages that got stuck: ${stuck.length}`);
for (const line of stuck.slice(0, 20)) console.log(`  ${line}`);
console.log(`skipped work and page errors: ${problems.length}`);
for (const p of [...new Set(problems)].slice(0, 20)) console.log(`FAIL ${p}`);
if (problems.length) ok = false;
if (filterNote) console.log(filterNote);
console.log(ok ? 'PASS' : 'FAIL');
process.exit(ok ? 0 : 1);
