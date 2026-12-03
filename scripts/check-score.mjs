// The color contrast of the live score's own notes and text against its ground, in light and dark,
// on the home page and on the three demo pages that run a build in the page (/demos/sponsors-ts-demo/,
// /demos/jianpu-demo/, /demos/braille/, the build's own dark mode tied to the site's): axe can't decide text and shapes inside an SVG and lists them as "incomplete"
// (npm run check:axe prints the count), so this measures them itself.
//
//   npm run check:score                    the local build, through the Worker
//   node scripts/check-score.mjs https://… a deployed site
//
// For every drawn element of the score's SVG (text, and the shapes of notes, rests, stems, beams,
// staff lines, barlines and so on) it takes the color the browser paints it with (fill, or stroke
// for a line) and the ground behind the score (the first opaque background above it, translucent
// ones composited), and computes WCAG's contrast ratio. Text needs 4.5:1 (WCAG 1.4.3); notes and the
// other shapes need 3:1 (1.4.11, graphics needed to read the score). A color used by anything
// below its limit fails the run, and the failure names the element. It also fails when it measured
// nothing (no score drawn, no text, no shapes) or when dark mode did not change the score's colors,
// so a score that never left light mode can't pass as a dark one. Prints the three most used
// colors per scheme.
import { chromium } from 'playwright';
import { startSite } from './site-server.mjs';

const TEXT_MIN = 4.5;
const SHAPE_MIN = 3;
const SCHEMES = ['light', 'dark'];
const WIDTHS = [1280, 375];
/**
 * Where the scores are: the home page's live demo, and the demos that run in their pages (their
 * score is drawn by the build's script into the score box; `ready` waits until it is drawn in the
 * page's mode).
 */
const DEMO_READY = (dark) =>
  !!window.osmd?.Sheet && !!document.querySelector('#osmdCanvasDiv svg') && document.body.style.opacity !== '0.3' && window.osmd.EngravingRules.DarkModeEnabled === dark;
const TARGETS = [
  { page: '/', score: '[data-score-demo] [data-osmd]' },
  { page: '/demos/sponsors-ts-demo/', score: '.osmd-demo [data-score-host]', ready: DEMO_READY },
  { page: '/demos/jianpu-demo/', score: '.osmd-demo [data-score-host]', ready: DEMO_READY },
  { page: '/demos/braille/', score: '.osmd-demo [data-score-host]', ready: DEMO_READY },
];

const site = await startSite(process.argv[2]);
const origin = new URL(site.base).origin;
const browser = await chromium.launch();

/** In the page: what the score is painted with, and on what. Serialized, so no outer names in here. */
function measure(selector) {
  const host = document.querySelector(selector);
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r, g, b, a };
  };
  // The ground: composite the backgrounds from the host up to the page on white.
  const layers = [];
  for (let n = host; n; n = n.parentElement) {
    const bg = parse(getComputedStyle(n).backgroundColor);
    if (bg && bg.a > 0) layers.push(bg);
    if (bg && bg.a === 1) break;
  }
  let ground = { r: 255, g: 255, b: 255 };
  for (const l of layers.reverse()) ground = { r: l.r * l.a + ground.r * (1 - l.a), g: l.g * l.a + ground.g * (1 - l.a), b: l.b * l.a + ground.b * (1 - l.a) };
  const svg = host.querySelector('svg');
  const found = [];
  if (svg) {
    for (const el of svg.querySelectorAll('text, tspan, path, rect, line, polyline, polygon, circle, ellipse')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const box = el.getBoundingClientRect();
      const isText = el.tagName === 'text' || el.tagName === 'tspan';
      if (isText ? !(el.textContent || '').trim() : box.width === 0 && box.height === 0) continue;
      // What it is painted with: the fill, or the stroke of a line; and how opaque.
      const fill = cs.fill !== 'none' ? parse(cs.fill) : null;
      const stroke = cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0 ? parse(cs.stroke) : null;
      const color = isText ? fill : fill ?? stroke;
      if (!color || color.a === 0) continue;
      const alpha = color.a * (parseFloat(cs.opacity) || 0) * (parseFloat(cs.fillOpacity) || 1);
      if (alpha === 0) continue;
      const mixed = { r: color.r * alpha + ground.r * (1 - alpha), g: color.g * alpha + ground.g * (1 - alpha), b: color.b * alpha + ground.b * (1 - alpha) };
      const cls = typeof el.className?.baseVal === 'string' && el.className.baseVal ? `.${el.className.baseVal.split(/\s+/)[0]}` : '';
      found.push({ kind: isText ? 'text' : 'shape', tag: el.tagName, color: mixed, label: `${el.tagName}${cls}${isText ? ` "${el.textContent.trim().slice(0, 24)}"` : ''}` });
    }
  }
  return { ground, found, drawn: !!svg };
}

const channel = (v) => {
  v /= 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const luminance = ({ r, g, b }) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

const problems = [];
const dominant = {};
let measured = 0;
for (const { page: PAGE, score: SCORE, ready } of TARGETS) {
for (const scheme of SCHEMES) {
  for (const width of WIDTHS) {
    const context = await browser.newContext({ colorScheme: scheme, viewport: { width, height: 900 }, locale: 'en-US', reducedMotion: 'reduce' });
    await context.route('**/*', (route) => (route.request().url().startsWith(origin) || route.request().url().startsWith('data:') ? route.continue() : route.abort()));
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(site.base + PAGE, { waitUntil: 'load' });
    // The score draws when it scrolls into view.
    await page.locator(SCORE).scrollIntoViewIfNeeded();
    await page.waitForSelector(`${SCORE} svg`, { timeout: 20000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    if (ready) {
      await page.waitForFunction(ready, scheme === 'dark', { timeout: 60000 }).catch(() => {});
      await page.waitForTimeout(300);
    }
    const result = await page.evaluate(measure, SCORE);
    const where = `${PAGE} ${scheme} ${width}px`;
    if (!result.drawn) problems.push(`${where}: no score was drawn in ${SCORE}`);
    for (const e of errors) problems.push(`${where}: JavaScript error ${e}`);
    const byColor = new Map();
    for (const f of result.found) {
      measured++;
      const key = `${f.kind} ${hex(f.color)}`;
      const entry = byColor.get(key) ?? { kind: f.kind, color: f.color, n: 0, example: f.label };
      entry.n++;
      byColor.set(key, entry);
    }
    const kinds = { text: 0, shape: 0 };
    for (const e of byColor.values()) kinds[e.kind] += e.n;
    if (result.drawn && (!kinds.text || !kinds.shape)) problems.push(`${where}: measured ${kinds.text} text and ${kinds.shape} shape elements, expected both`);
    const rows = [...byColor.values()].sort((a, b) => b.n - a.n);
    for (const e of rows) {
      const min = e.kind === 'text' ? TEXT_MIN : SHAPE_MIN;
      const r = ratio(e.color, result.ground);
      if (r < min) problems.push(`${where}: ${e.kind} ${hex(e.color)} on ${hex(result.ground)} is ${r.toFixed(2)}:1, needs ${min}:1 (${e.n} elements, e.g. ${e.example})`);
    }
    console.log(
      `${where}: ground ${hex(result.ground)}, ${kinds.text} text + ${kinds.shape} shape elements: ` +
        rows
          .slice(0, 3)
          .map((e) => `${e.kind} ${hex(e.color)} x${e.n} = ${ratio(e.color, result.ground).toFixed(1)}:1`)
          .join('; ')
    );
    ((dominant[PAGE] ??= {})[scheme] ??= []).push(rows[0] && hex(rows[0].color) + '/' + hex(result.ground));
    await context.close();
  }
}
}
await browser.close();
await site.close();
for (const [PAGE, d] of Object.entries(dominant)) {
  if (d.light?.[0] && d.light[0] === d.dark?.[0]) problems.push(`${PAGE}: dark mode did not change the score: the same colors on the same ground (${d.light[0]})`);
}
if (!measured) problems.push('nothing was measured');
console.log(`score contrast (text >= ${TEXT_MIN}:1, shapes >= ${SHAPE_MIN}:1): ${measured} elements measured, ${problems.length} problems`);
for (const p of problems) console.log(`FAIL ${p}`);
console.log(problems.length ? 'FAIL' : 'PASS');
process.exit(problems.length ? 1 : 0);
