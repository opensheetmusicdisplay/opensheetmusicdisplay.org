// Parity checks for the hosted demo builds, one check per row of the checklist below (everything
// the old site's demos could do), in headless Chromium:
//
//   npm run check:demos                 the three builds this site serves (public/wp-content/uploads/sites/2/),
//                                       through the real Worker on the local build (dist/), plus the public demo
//                                       on GitHub Pages
//   npm run check:demos -- --live       the same checks against today's WordPress site, to tell a cross the
//                                       migration caused from one that is also a cross there
//   npm run check:demos -- --live --write-baseline   keep the live run's crosses in migration/demo-builds/live-crosses.json
//   npm run check:demos -- --strict     exit 1 on every cross, also those the live site has
//   npm run check:demos -- --only=sponsors,braille   fewer builds
//   npm run check:demos -- --rows=URL    only rows whose name contains the text
//   npm run check:demos -- --pages       the same rows against the demos that run in this site's pages
//                                       (/demos/sponsors-ts-demo/, /demos/jianpu-demo/, /demos/braille/,
//                                       src/components/demos/InPageDemo.astro), through the local Worker
//
// Builds: sponsors = ts-gh-sponsors-demo, jianpu = ts-jianpu-demo, braille = osmd-braille-demo,
// public = https://opensheetmusicdisplay.github.io/demo/ (stays where it is). A row runs for the builds
// the checklist's "In" column lists; "sponsors" there means the sponsors build and the Jianpu build,
// which is the sponsors build plus the Jianpu switch.
//
// Prints the checklist with a tick or a cross per row and build (a dash where the row doesn't apply),
// then the reason for every cross. A cross marked * is one the live WordPress site has too (the file
// live-crosses.json holds the live run's): the builds are served as they are, so those are findings about
// today's builds, not about this migration. Exit code 1 on any cross that is not on that list (and on a
// failed serving check); --strict also fails on the listed ones. Audio rows prove that the feature runs
// (the control exists and works, an export produces a file of the right type and a plausible size);
// nobody judges the sound here. Rows that can't be checked by machine are listed at the end with what
// a person has to do instead; they are not ticked.
//
// With --pages a row runs on the page instead of the build's own address; the build's script is the
// same file. Three things a visitor does on the page first, the rows do too: a settings section is
// opened before its controls are used (they sit in <details>), the score gets the focus before the
// arrow keys (on the page they move the cursor only from there), and the build's title bar is the
// page's default off (showHeader=1 shows it). The crosses the live site has are marked as above.
//
// On their own addresses the builds load their helpers from other hosts (Semantic UI and Material
// components from CDNs, the piano soundfonts from github.io, the MP3 encoder from jsDelivr, the PDF
// viewer from cdnjs), so the run needs a network. With --pages the page loads none of the style
// sheets or fonts and the piano from this site; the MP3 encoder (jsDelivr) and the sounds of other
// instruments (github.io) still come from other hosts. Nothing of this site's goes there.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';
import { root, startSite } from './site-server.mjs';

const args = process.argv.slice(2);
const LIVE = args.includes('--live');
const PAGES = args.includes('--pages');
const PAGE_PATHS = { sponsors: '/demos/sponsors-ts-demo/', jianpu: '/demos/jianpu-demo/', braille: '/demos/braille/' };
const only = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const STRICT = args.includes('--strict');
const WRITE_BASELINE = args.includes('--write-baseline');
const BASELINE = path.join(root, 'migration/demo-builds/live-crosses.json');
const rowFilter = (args.find((a) => a.startsWith('--rows=')) || '').slice(7).toLowerCase();
const BASE_PATH = '/wp-content/uploads/sites/2';
const FOLDERS = { sponsors: 'ts-gh-sponsors-demo', jianpu: 'ts-jianpu-demo', braille: 'osmd-braille-demo' };
const PUBLIC_DEMO = 'https://opensheetmusicdisplay.github.io/demo/';
const ALL = ['sponsors', 'jianpu', 'braille', 'public'];
const SPONSORS = ['sponsors', 'jianpu'];

// ---------------------------------------------------------------------------------------------
// small helpers

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (cond, msg) => {
  if (!cond) throw new Error(msg);
};
const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const SCRATCH = mkdtempSync(path.join(tmpdir(), 'check-demos-'));

// MusicXML the file rows load: a title nobody else has, two measures.
const PROBE_TITLE = 'Parity Probe Title';
const probeXml = `<?xml version="1.0" encoding="UTF-8"?>
<score-partwise version="3.1"><work><work-title>${PROBE_TITLE}</work-title></work>
<part-list><score-part id="P1"><part-name>Probe</part-name></score-part></part-list>
<part id="P1"><measure number="1"><attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>
<note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>whole</type></note></measure>
<measure number="2"><note><pitch><step>E</step><octave>5</octave></pitch><duration>4</duration><type>whole</type></note></measure></part></score-partwise>`;

// ---------------------------------------------------------------------------------------------
// a build under test

class Build {
  constructor(name, url, browser) {
    this.name = name;
    this.url = url; // ends with /
    this.browser = browser;
    this.errors = [];
  }

  /** A fresh page on the build, ready when the first score is drawn. */
  async open(query = '', { viewport = { width: 1280, height: 900 }, scoreExpected = true, init, blockIcons = false } = {}) {
    const context = await this.browser.newContext({ viewport, acceptDownloads: true, locale: 'en-US' });
    if (init) await context.addInitScript(init);
    const page = await context.newPage();
    page.demo = { logs: [], requests: [], responses: [], pageErrors: [] };
    page.on('console', (m) => page.demo.logs.push(m.text()));
    page.on('pageerror', (e) => page.demo.pageErrors.push(e.message));
    page.on('request', (r) => page.demo.requests.push(r.url()));
    page.on('response', (r) => page.demo.responses.push({ url: r.url(), status: r.status() }));
    page.setDefaultTimeout(30000);
    await page.goto(this.url + (query ? '?' + query : ''), { waitUntil: 'domcontentloaded' });
    if (scoreExpected) await this.ready(page);
    else await page.waitForFunction(() => !!window.osmd, null, { timeout: 30000 });
    // on the page: open every settings section, as a visitor would before using its controls
    if (PAGES) await page.evaluate(() => document.querySelectorAll('.osmd-demo details').forEach((d) => (d.open = true)));
    return page;
  }

  /** The score is drawn and the controls are enabled again. */
  async ready(page, timeout = 60000) {
    await page.waitForFunction(
      () => !!window.osmd && window.osmd.Sheet && document.body.style.opacity !== '0.3' && document.querySelector('#osmdCanvasDiv svg, #osmdCanvasDiv canvas'),
      null,
      { timeout },
    );
  }

  /** After an action that disables the controls while it works: wait until they are back. */
  async settle(page, timeout = 60000) {
    await page.waitForFunction(() => document.body.style.opacity === '1' || document.body.style.opacity === '', null, { timeout });
    await sleep(150);
  }

  async pick(page, value) {
    await page.selectOption('#selectSample', value);
    await this.settle(page);
  }

  async close(page) {
    await page.context().close();
  }
}

/** Runs `fn(page)` on a fresh page of the build and always closes it. */
async function withPage(build, query, opts, fn) {
  const page = await build.open(query, opts);
  try {
    return await fn(page);
  } finally {
    await build.close(page);
  }
}

const sheetTitle = (page) => page.evaluate(() => window.osmd.Sheet.TitleString || window.osmd.Sheet.FullNameString);
const svgHtml = (page) => page.evaluate(() => document.querySelector('#osmdCanvasDiv')?.innerHTML ?? '');
const hasId = (page, id) => page.evaluate((i) => !!document.getElementById(i), id);
const toggle = async (page, id) => {
  // Semantic UI hides the real checkbox behind its label: click the input itself.
  await page.evaluate((i) => document.getElementById(i).click(), id);
  await sleep(100);
};
/** Where the cursor sits (its own left and top, so scrolling can't move it) and whether it is shown. */
const cursorBox = (page) =>
  page.evaluate(() => {
    const el = document.getElementById('cursorImg-0');
    return el ? `${el.style.left},${el.style.top},${el.style.display}` : null;
  });

// ---------------------------------------------------------------------------------------------
// the checklist: one entry per feature of the old site's demos, so a cross names the feature. `in`
// lists the builds that have it.

const ROWS = [];
const row = (area, feature, builds, fn, extra = {}) => ROWS.push({ area, feature, builds, fn, ...extra });

// ---- Files
row('Files', 'samples to pick from (70 or more)', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const n = await page.evaluate(() => document.getElementById('selectSample').options.length);
    ok(n >= 70, `the sample list has ${n} entries`);
    const before = await sheetTitle(page);
    const options = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value));
    const other = options.find((o) => /Mozart_DasVeilchen|Land_der_Berge/.test(o));
    await b.pick(page, other);
    ok((await sheetTitle(page)) !== before, 'picking another sample did not load it');
  }),
);

row('Files', 'open a file', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    await page.setInputFiles('#open-file-input', { name: 'probe.musicxml', mimeType: 'application/xml', buffer: Buffer.from(probeXml) });
    await page.waitForFunction((t) => window.osmd.Sheet && (window.osmd.Sheet.TitleString || '').includes(t) && document.body.style.opacity !== '0.3', PROBE_TITLE);
    ok(/Parity Probe/.test(await page.evaluate(() => document.getElementById('osmdCanvasDiv').textContent)), 'the opened file is not drawn');
  }),
);

row('Files', 'drop a file anywhere on the page', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    await page.evaluate(
      ({ xml }) => {
        const dt = new DataTransfer();
        dt.items.add(new File([xml], 'dropped.musicxml', { type: 'application/xml' }));
        const target = document.getElementById('header') || document.body;
        for (const type of ['dragenter', 'dragover', 'drop']) {
          target.dispatchEvent(new DragEvent(type, { dataTransfer: dt, bubbles: true, cancelable: true }));
        }
      },
      { xml: probeXml },
    );
    await page.waitForFunction((t) => (window.osmd.Sheet.TitleString || '').includes(t), PROBE_TITLE);
  }),
);

row('Files', 'sample folders: every sample and annotation answers', ALL, async (b) => {
  const page = await b.open();
  try {
    // where the build fetches its samples from: the request that loaded the first sample
    const first = page.demo.requests.find((u) => /\.(xml|musicxml|mxl)(\?|$)/i.test(u) && !/\/(annotations)\//.test(u) && u.startsWith(b.url));
    ok(first, 'the build requested no sample file of its own folder on load');
    const folder = first.slice(0, first.lastIndexOf('/') + 1);
    const options = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value));
    const bad = [];
    const queue = [...new Set(options)];
    await Promise.all(
      Array.from({ length: 6 }, async () => {
        while (queue.length) {
          const f = queue.pop();
          const res = await page.request.get(folder + f.split('/').map(encodeURIComponent).join('/'));
          const body = res.status() === 200 ? await res.body() : Buffer.alloc(0);
          const looksRight = /\.mxl$/i.test(f) ? body.subarray(0, 2).toString() === 'PK' : /<score-(partwise|timewise)/.test(body.subarray(0, 4000).toString('utf8')) || body.length > 500;
          if (res.status() !== 200 || !looksRight || /^<!DOCTYPE html/i.test(body.subarray(0, 20).toString())) bad.push(`${f} (${res.status()})`);
        }
      }),
    );
    ok(!bad.length, `${bad.length} of ${options.length} samples don't load from ${folder}: ${bad.slice(0, 4).join(', ')}`);
    // the annotations demo: the sample that has annotation layers loads them from samples/annotations/
    if (await hasId(page, 'start-annotations-btn')) {
      const ann = ['teacher', 'singer', 'pianist'].map((who) => `${folder}annotations/Beethoven_AnDieFerneGeliebte_annotation_${who}.xml`);
      for (const url of ann) {
        const res = await page.request.get(url);
        ok(res.status() === 200 && /<(\?xml|annotation|score|layer)/i.test((await res.text()).slice(0, 400)), `${url} answers ${res.status()}`);
      }
    }
  } finally {
    await b.close(page);
  }
});

// ---- View
const FORMATS = [
  ['endless', null],
  ['A3 P', [297, 420]],
  ['A3 L', [420, 297]],
  ['A4 P', [210, 297]],
  ['A4 L', [297, 210]],
  ['A5 P', [148, 210]],
  ['A5 L', [210, 148]],
  ['Letter P', [215.9, 279.4]],
  ['Letter L', [279.4, 215.9]],
];

row('View', 'zoom in and out, with the value shown', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const shown = () => page.evaluate(() => document.getElementById('zoom-str-portrait').textContent.trim());
    ok((await shown()) === '100%', `starts at ${await shown()}`);
    await page.click('#zoom-in-btn');
    await b.settle(page);
    ok((await shown()) === '120%', `zoom in shows ${await shown()}`);
    ok((await page.evaluate(() => window.osmd.Zoom)) > 1.1, 'zoom in did not change the score zoom');
    await page.click('#zoom-out-btn');
    await page.click('#zoom-out-btn').catch(() => {});
    await b.settle(page);
    const v = await shown();
    ok(v === '83%' || v === '100%' || /^\d+%$/.test(v) && parseInt(v) < 100, `zoom out shows ${v}`);
  }),
);

row('View', 'page size: endless, A3, A4, A5, Letter, portrait and landscape', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const values = await page.evaluate(() => [...document.getElementById('selectPageSize').options].map((o) => o.value));
    ok(JSON.stringify(values) === JSON.stringify(FORMATS.map((f) => f[0])), `the page size menu lists ${values.join(', ')}`);
    for (const [name, size] of FORMATS) {
      await page.selectOption('#selectPageSize', name);
      await b.settle(page);
      const got = await page.evaluate(() => {
        const f = window.osmd.rules.PageFormat;
        return { undef: !!f.IsUndefined, w: f.width, h: f.height, svgs: document.querySelectorAll('#osmdCanvasDiv svg').length };
      });
      ok(got.svgs > 0, `${name}: nothing drawn`);
      if (!size) ok(got.undef, 'endless is not endless');
      else ok(!got.undef && Math.abs(got.w / got.h - size[0] / size[1]) < 0.02, `${name}: page is ${got.w} x ${got.h}`);
    }
  }),
);

row('View', 'dark mode', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const dark = () => page.evaluate(() => window.osmd.EngravingRules.DarkModeEnabled);
    ok(!(await dark()), 'starts dark');
    const light = await svgHtml(page);
    await page.click('#dark-mode-btn');
    await b.settle(page);
    ok(await dark(), 'the button did not switch dark mode on');
    ok((await svgHtml(page)) !== light, 'the score looks the same in dark mode');
    await page.click('#dark-mode-btn');
    await b.settle(page);
    ok(!(await dark()), 'the button did not switch it off again');
  }),
);

row('View', 'incremental rendering (load on scroll)', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const options = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value));
    await b.pick(page, options.find((o) => /ActorPrelude/.test(o))); // a large score: the demo may switch incremental rendering on by itself
    const state = () => page.evaluate(() => ({ checked: document.getElementById('incremental-checkbox').checked, active: !!window.osmd.IncrementalRenderingActive, size: document.getElementById('osmdCanvasDiv').innerHTML.length }));
    const set = async (want) => {
      if ((await state()).checked !== want) {
        await toggle(page, 'incremental-checkbox');
        await b.settle(page);
      }
      return state();
    };
    const on = await set(true);
    ok(on.active, 'incremental rendering is not active with the checkbox ticked');
    const off = await set(false);
    ok(!off.active, 'incremental rendering stays active with the checkbox cleared');
    ok(on.size < off.size * 0.5, `incremental render drew ${on.size} bytes of SVG, the full render ${off.size}`);
    await set(true);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForFunction((n) => document.getElementById('osmdCanvasDiv').innerHTML.length > n * 1.1, on.size, { timeout: 30000 });
  }),
);

// ---- Cursor
row('Cursor', 'show, hide, previous, next, reset', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    await page.click('#show-cursor-btn');
    const start = await cursorBox(page);
    ok(start && !start.endsWith('none'), `the cursor is not shown (${start})`);
    await page.click('#hide-cursor-btn');
    ok((await cursorBox(page)).endsWith('none'), 'hide did not hide the cursor');
    await page.click('#show-cursor-btn');
    await page.click('#next-cursor-btn');
    await page.click('#next-cursor-btn');
    const moved = await cursorBox(page);
    ok(moved !== start, 'next did not move the cursor');
    await page.click('#previous-cursor-btn');
    const back = await cursorBox(page);
    ok(back !== moved, 'previous did not move the cursor');
    await page.click('#reset-cursor-btn');
    ok((await cursorBox(page)) === start, 'reset did not bring the cursor back to the start');
  }),
);

row('Cursor', 'follow cursor', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const follow = () => page.evaluate(() => window.osmd.FollowCursor);
    const was = await follow();
    await toggle(page, 'follow-cursor-checkbox');
    ok((await follow()) !== was, 'the checkbox does not switch FollowCursor');
    ok(await page.evaluate(() => document.getElementById('follow-cursor-checkbox').checked === window.osmd.FollowCursor), 'checkbox and option disagree');
  }),
);

row('Cursor', 'left and right arrow keys', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    await page.click('#show-cursor-btn');
    await page.click('#reset-cursor-btn');
    // the build's address: from anywhere; the page: from the score only (the keyboard check
    // proves that the arrows do nothing to the cursor elsewhere there)
    if (PAGES) await page.focus('#osmdCanvasDiv');
    else await page.evaluate(() => document.activeElement?.blur());
    const start = await cursorBox(page);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    const moved = await cursorBox(page);
    ok(moved !== start, 'the right arrow did not move the cursor');
    const x = (box) => parseFloat(box);
    await page.keyboard.press('ArrowLeft');
    const left = await cursorBox(page);
    ok(left !== moved && x(left) < x(moved), 'the left arrow did not move the cursor back');
  }),
);

// ---- Transpose
const transposeBy = async (b, page, semitones) => {
  await page.fill('#transpose', String(semitones));
  await page.click('#transpose-btn');
  await b.settle(page);
};

row('Transpose', 'by semitones', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const before = await svgHtml(page);
    await transposeBy(b, page, 2);
    ok((await page.evaluate(() => window.osmd.Sheet.Transpose)) === 2, 'the sheet is not transposed by 2');
    ok((await svgHtml(page)) !== before, 'the score looks the same after transposing');
    await transposeBy(b, page, 0);
    ok((await svgHtml(page)) === before || (await page.evaluate(() => window.osmd.Sheet.Transpose)) === 0, 'transposing back by 0 failed');
  }),
);

row('Transpose', 'keep note spelling (transpose by interval)', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    ok(await hasId(page, 'transpose-interval-checkbox'), 'the "Keep note spelling" checkbox is missing');
    const options = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value));
    await b.pick(page, options.find((o) => /function_test_accidentals/.test(o)));
    await transposeBy(b, page, 1);
    const bySemitone = await svgHtml(page);
    await transposeBy(b, page, 0);
    await toggle(page, 'transpose-interval-checkbox');
    ok(await page.evaluate(() => document.getElementById('transpose-interval-checkbox').checked), 'the checkbox did not switch on');
    await transposeBy(b, page, 1);
    ok((await svgHtml(page)) !== bySemitone, 'transposing by interval spells the notes the same way as by semitones');
  }),
);

// ---- Export
row('Export', 'create PDF', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const [download] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.click('#print-pdf-btn')]);
    const file = path.join(SCRATCH, `${b.name}.pdf`);
    await download.saveAs(file);
    const buf = readFileSync(file);
    ok(buf.subarray(0, 5).toString() === '%PDF-', 'the download is not a PDF');
    ok(buf.length > 5000, `the PDF is only ${buf.length} bytes`);
    ok(/\.pdf$/i.test(download.suggestedFilename()), `file name ${download.suggestedFilename()}`);
  }),
);

const exportRow = (format, check) =>
  row('Export', `${format.toUpperCase()} audio, with progress`, SPONSORS, (b) =>
    withPage(b, '', {}, async (page) => {
      await page.evaluate(() => {
        window.__phases = [];
        const el = document.getElementById('audioExportStatus');
        new MutationObserver(() => window.__phases.push(el.textContent)).observe(el, { childList: true, characterData: true, subtree: true });
      });
      const [download] = await Promise.all([page.waitForEvent('download', { timeout: 120000 }), page.click(`#audioExport${format === 'wav' ? 'Wav' : 'Mp3'}Btn`)]);
      const file = path.join(SCRATCH, `${b.name}.${format}`);
      await download.saveAs(file);
      const buf = readFileSync(file);
      check(buf);
      ok(download.suggestedFilename().endsWith('.' + format), `file name ${download.suggestedFilename()}`);
      await page.waitForFunction((f) => new RegExp(`^${f.toUpperCase()}: \\d+ notes`).test(document.getElementById('audioExportStatus').textContent), format, { timeout: 30000 });
      const phases = await page.evaluate(() => window.__phases);
      ok(phases.some((p) => /…$/.test(p)), `no progress text while exporting (${phases.length} updates)`);
    }),
  );
exportRow('wav', (buf) => {
  ok(buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WAVE', 'the file is not a WAV');
  ok(buf.length > 100000, `the WAV is only ${buf.length} bytes`);
});
exportRow('mp3', (buf) => {
  ok(buf.subarray(0, 3).toString() === 'ID3' || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0), 'the file is not an MP3');
  ok(buf.length > 10000, `the MP3 is only ${buf.length} bytes`);
});

// ---- Playback
const openPanel = async (page) => {
  await page.click('#playback-settings-button');
  await page.waitForFunction(() => document.querySelector('.control-panel:not(.annotation-ui-container.hide)') && !document.querySelector('.control-panel.hide') && document.querySelector('.playpause-button'));
};
const waitSounds = (page) => page.waitForFunction(() => window.osmd.PlaybackManager && window.osmd.PlaybackManager.audioPlayer && true, null, { timeout: 60000 });
const soundsLoaded = (page) => page.waitForFunction(() => window.__soundsReady, null, { timeout: 90000 });
const initSounds = () => {
  window.__soundsReady = false;
  const log = console.info.bind(console);
  console.info = (...a) => {
    if (/All sounds loaded/.test(String(a[0]))) window.__soundsReady = true;
    log(...a);
  };
};

row('Playback', 'control panel: play, pause, stop, tempo, mixer, metronome', SPONSORS, (b) =>
  withPage(b, '', { init: initSounds }, async (page) => {
    await openPanel(page);
    for (const sel of ['.playpause-button', '.reset-button', '.metronome-slider', '.volume-slider']) ok(await page.$(sel), `${sel} is missing from the panel`);
    // tempo
    const bpm = () => page.evaluate(() => +document.querySelector('.metronome-slider').getAttribute('aria-valuenow'));
    const b0 = await bpm();
    await page.focus('.metronome-slider');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    ok((await bpm()) > b0, 'the tempo slider does not change the tempo');
    ok((await page.evaluate(() => window.osmd.PlaybackManager.currentBPM || window.osmd.PlaybackManager.CurrentBPM || 1)) > 0, 'no tempo in the player');
    // the mixer sits behind the second tab (the speaker icon: its ligature text, which the page
    // moves into data-icon, see InPageDemo.astro)
    await page.evaluate(() => [...document.querySelectorAll('.control-panel .mdc-tab')].find((t) => /volume_up/.test(t.textContent) || t.querySelector('[data-icon="volume_up"]'))?.click());
    await page.waitForFunction(() => !document.querySelector('.volume-toolbar').classList.contains('hide'), null, { timeout: 5000 }).catch(() => {});
    const tracks = await page.evaluate(() => [...document.querySelectorAll('.volume-toolbar label')].map((l) => l.textContent.trim()));
    ok(tracks.includes('Metronome') && tracks.length >= 2, `mixer tracks: ${tracks.join(', ')}`);
    // mixer: mute and unmute a track
    const mute = await page.$('.volume-toolbar .mute-button');
    const pressed = () => mute.getAttribute('aria-pressed');
    const p0 = await pressed();
    await mute.click();
    ok((await pressed()) !== p0, 'the mute button of a mixer track does not toggle');
    await mute.click();
    // metronome track is the first one: its slider moves the metronome volume
    const mv = await page.evaluate(() => window.osmd.PlaybackManager.Metronome.Volume);
    await page.focus('[id="-1-slider"]');
    await page.keyboard.press('End');
    await page.keyboard.press('End');
    ok((await page.evaluate(() => window.osmd.PlaybackManager.Metronome.Volume)) !== mv, 'the metronome volume slider does nothing');
    // play, pause, stop
    await soundsLoaded(page);
    const pos = () => page.evaluate(() => window.osmd.cursor.iterator.CurrentVoiceEntries?.[0]?.Timestamp?.RealValue ?? window.osmd.cursor.iterator.currentTimeStamp?.RealValue);
    await page.click('.reset-button');
    await sleep(300);
    const x0 = await pos();
    await page.click('.playpause-button');
    await page.waitForFunction((x) => (window.osmd.cursor.iterator.CurrentVoiceEntries?.[0]?.Timestamp?.RealValue ?? window.osmd.cursor.iterator.currentTimeStamp?.RealValue) !== x, x0, { timeout: 30000 });
    await page.click('.playpause-button'); // pause
    await sleep(300);
    const paused = await pos();
    await sleep(1200);
    ok((await pos()) === paused, 'pause did not stop the cursor');
    await page.click('.reset-button'); // stop
    await sleep(300);
    ok((await pos()) === x0, 'stop did not bring the cursor back to the start');
  }),
);

row('Playback', 'count-in with metronome volume; playback cursor during the count-in', SPONSORS, (b) =>
  withPage(b, '', { init: initSounds }, async (page) => {
    await openPanel(page);
    ok(await hasId(page, 'precount-checkbox'), 'no count-in checkbox');
    await toggle(page, 'precount-checkbox');
    ok(await page.evaluate(() => window.osmd.PlaybackManager.DoPreCount === true), 'the count-in checkbox does not switch the count-in on');
    await page.$eval('#metronome-volume-slider', (el) => {
      el.value = '0.7';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    ok((await page.evaluate(() => window.osmd.PlaybackManager.Metronome.PreCountVolume)) === 0.7, 'the metronome volume slider does not set the count-in volume');
    const before = await page.evaluate(() => window.osmd.EngravingRules.RenderPlaybackPositionCursorDuringCountIn);
    await toggle(page, 'playback-position-cursor-checkbox');
    ok((await page.evaluate(() => window.osmd.EngravingRules.RenderPlaybackPositionCursorDuringCountIn)) !== before, 'the count-in cursor checkbox does nothing');
    await soundsLoaded(page);
    await page.click('.playpause-button');
    await sleep(1500);
    await page.click('.playpause-button');
  }),
);

row('Playback', 'dynamics: play XML dynamics, per-note dynamics, normalize, perceptual (dB)', SPONSORS, (b) =>
  withPage(b, 'dynamics=1', {}, async (page) => {
    const flags = [
      ['dynamics-playback-checkbox', 'DynamicsVolumePlaybackEnabled'],
      ['dynamics-normalize-checkbox', 'DynamicsVolumeNormalize'],
      ['dynamics-perceptual-checkbox', 'DynamicsVolumePerceptual'],
    ];
    for (const [id, rule] of flags) {
      ok(await hasId(page, id), `${id} is missing`);
      const was = await page.evaluate((r) => window.osmd.EngravingRules[r], rule);
      await toggle(page, id);
      const now = await page.evaluate((r) => window.osmd.EngravingRules[r], rule);
      ok(now !== was, `${id} does not change ${rule} (${was} -> ${now})`);
    }
    ok(await hasId(page, 'dynamics-source-note-checkbox'), 'the per-note dynamics checkbox is missing');
    const was = await page.evaluate(() => window.osmd.EngravingRules.DynamicsVolumeSource);
    await toggle(page, 'dynamics-source-note-checkbox');
    ok((await page.evaluate(() => window.osmd.EngravingRules.DynamicsVolumeSource)) !== was, 'the per-note dynamics checkbox does nothing');
  }),
);

row('Playback', 'loop: measures, repetitions, pause, count-in, tempo ramp, alternate dynamics', SPONSORS, (b) =>
  withPage(b, 'dynamics=1', { init: initSounds }, async (page) => {
    await openPanel(page);
    await soundsLoaded(page);
    await page.fill('#loop-start', '2');
    await page.fill('#loop-end', '3');
    await page.fill('#loop-times', '3');
    await page.fill('#loop-pause-seconds', '0.5');
    await page.fill('#loop-bpm-start', '60');
    await page.fill('#loop-bpm-end', '90');
    await page.fill('#loop-bpm-increment', '10');
    await page.click('#loop-set-btn');
    const state = await page.evaluate(() => {
      const pm = window.osmd.PlaybackManager;
      return { looping: pm.IsLooping, start: pm.loopStart?.realValue, end: pm.loopEnd?.realValue, remaining: pm.loopRemaining, pause: pm.LoopPauseMs };
    });
    ok(state.looping === true, '"Set loop" did not start a loop');
    ok(state.start === 1 && state.end === 3 && state.remaining === 2, `loop runs ${state.start} to ${state.end} with ${state.remaining} repetitions left`);
    ok(state.pause === 500, `pause between repetitions is ${state.pause} ms`);
    await toggle(page, 'loop-precount-checkbox');
    ok(await page.evaluate(() => window.osmd.PlaybackManager.DoLoopPreCount === true), 'the loop count-in checkbox does nothing');
    await toggle(page, 'alternate-dynamics-loop-checkbox');
    ok(await page.evaluate(() => window.osmd.EngravingRules.AlternateDynamicsUsageInLoop === true), 'the alternate-dynamics checkbox does nothing');
    await page.click('#loop-clear-btn');
    ok(await page.evaluate(() => window.osmd.PlaybackManager.IsLooping === false), 'Clear did not end the loop');
  }),
);

// ---- Jianpu
const noteheads = (page) => page.evaluate(() => document.querySelectorAll('#osmdCanvasDiv .vf-notehead').length);
const numerals = (page) => page.evaluate(() => [...document.querySelectorAll('#osmdCanvasDiv svg text')].filter((t) => /^[1-7]$/.test(t.textContent)).length);
row('Jianpu', 'switch Jianpu/classical, with playback', ['jianpu'], (b) =>
  withPage(b, '', { init: initSounds }, async (page) => {
    ok(await hasId(page, 'jianpuSwitch'), 'the Jianpu switch is missing');
    // the Jianpu build starts in Jianpu: numerals, no noteheads
    ok((await page.evaluate(() => window.osmd.EngravingRules.JianpuAlwaysUsed)) === true, 'the build does not start in Jianpu');
    ok((await noteheads(page)) === 0 && (await numerals(page)) > 20, `Jianpu score has ${await noteheads(page)} noteheads and ${await numerals(page)} numerals`);
    // playback in Jianpu: the cursor moves
    await openPanel(page);
    await soundsLoaded(page);
    const x0 = await cursorBox(page);
    await page.click('.playpause-button');
    await page.waitForFunction((x) => {
      const el = document.getElementById('cursorImg-0');
      return `${el.style.left},${el.style.top},${el.style.display}` !== x;
    }, x0, { timeout: 30000 });
    await page.click('.playpause-button');
    // the switch: classical (noteheads), and back
    await toggle(page, 'jianpuSwitch');
    await page.waitForFunction(() => window.osmd.EngravingRules.JianpuAlwaysUsed === false, null, { timeout: 5000 });
    await b.ready(page);
    await page.waitForFunction(() => document.querySelectorAll('#osmdCanvasDiv .vf-notehead').length > 50, null, { timeout: 30000 });
    await toggle(page, 'jianpuSwitch');
    await page.waitForFunction(() => window.osmd.EngravingRules.JianpuAlwaysUsed === true && document.querySelectorAll('#osmdCanvasDiv .vf-notehead').length === 0 && document.querySelector('#osmdCanvasDiv svg'), null, { timeout: 30000 });
  }),
);

// ---- Braille
const BRAILLE = /[⠀-⣿]/;
const brailleText = (page) => page.evaluate(() => document.getElementById('brailleContainer')?.innerText ?? '');
const brailleSample = async (b, page, re) => {
  const options = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value));
  const value = options.find((o) => re.test(o));
  ok(value, `no sample matching ${re}`);
  await b.pick(page, value);
};
/** Switches Music Braille on where the build has the master checkbox (it is always on in the Braille build). */
const brailleOn = async (page) => {
  if (await hasId(page, 'braille-show-checkbox')) {
    if (!(await page.evaluate(() => document.getElementById('braille-show-checkbox').checked))) await toggle(page, 'braille-show-checkbox');
    await sleep(500);
  }
};
const BRAILLE_IN = ['sponsors', 'jianpu', 'braille'];

row('Braille', 'Music Braille below the score, the classical score above', BRAILLE_IN, (b) =>
  withPage(b, '', {}, async (page) => {
    await brailleSample(b, page, /test_Braille_Accidentals/);
    await brailleOn(page);
    await page.waitForFunction(() => /[⠀-⣿]/.test(document.getElementById('brailleContainer')?.innerText ?? ''), null, { timeout: 20000 });
    ok(await page.evaluate(() => !!document.querySelector('#osmdCanvasDiv svg')), 'no classical score above the braille');
    const above = await page.evaluate(() => document.getElementById('osmdCanvasDiv').getBoundingClientRect().top < document.getElementById('brailleContainer').getBoundingClientRect().top);
    ok(above, 'the braille is not below the classical score');
  }),
);

row('Braille', 'braille lyrics', BRAILLE_IN, (b) =>
  withPage(b, '', {}, async (page) => {
    await brailleSample(b, page, /test_Braille_Lyrics_Simple/);
    await brailleOn(page);
    const without = await brailleText(page);
    await toggle(page, 'braille-lyrics-checkbox');
    await sleep(500);
    const withLyrics = await brailleText(page);
    ok(BRAILLE.test(withLyrics) && withLyrics !== without, 'the lyrics checkbox does not change the braille');
  }),
);

row('Braille', 'facsimile mode', BRAILLE_IN, (b) =>
  withPage(b, '', {}, async (page) => {
    await brailleSample(b, page, /test_Braille_Facsimile/);
    await brailleOn(page);
    await sleep(500);
    const state = async () => (await brailleText(page)) + '|' + (await page.evaluate(() => document.getElementById('braille-facsimile-checkbox').checked));
    const before = await state();
    if (!before.endsWith('true')) await toggle(page, 'braille-facsimile-checkbox');
    await sleep(500);
    const on = await brailleText(page);
    ok(/facsimile/i.test(on) && !/nonfacsimile/i.test(on), 'braille output does not report facsimile mode');
    await toggle(page, 'braille-facsimile-checkbox');
    await sleep(500);
    ok(/nonfacsimile/i.test(await brailleText(page)), 'switching facsimile off does not leave facsimile mode');
  }),
);

row('Braille', 'bar-over-bar (keyboard)', BRAILLE_IN, (b) =>
  withPage(b, '', {}, async (page) => {
    await brailleSample(b, page, /test_Braille_BarOverBar/);
    await brailleOn(page);
    const before = await brailleText(page);
    await toggle(page, 'braille-bar-over-bar-checkbox');
    await sleep(500);
    const after = await brailleText(page);
    ok(BRAILLE.test(after) && after !== before, 'bar-over-bar does not change the braille');
  }),
);

row('Braille', 'ensemble (instrument abbreviations)', BRAILLE_IN, (b) =>
  withPage(b, '', {}, async (page) => {
    await brailleSample(b, page, /test_Braille_Ensemble_Quartet/);
    await brailleOn(page);
    const before = await brailleText(page);
    await toggle(page, 'braille-ensemble-checkbox');
    await sleep(500);
    const after = await brailleText(page);
    ok(BRAILLE.test(after) && after !== before, 'ensemble does not change the braille');
  }),
);

row('Braille', "the Braille demo's translation table for sighted helpers", ['braille'], (b) =>
  withPage(b, '', {}, async (page) => {
    await brailleSample(b, page, /test_Braille_Accidentals/);
    const t = await page.evaluate(() => {
      const table = document.querySelector('#brailleContainer table');
      return table ? { heads: [...table.querySelectorAll('th')].map((h) => h.textContent.trim()), rows: table.querySelectorAll('tbody tr').length, text: table.innerText } : null;
    });
    ok(t, 'no translation table under the braille');
    ok(JSON.stringify(t.heads) === JSON.stringify(['#', 'Braille', 'Meaning', 'Measure']), `table columns: ${t.heads.join(', ')}`);
    ok(t.rows > 3 && /sharp/.test(t.text) && BRAILLE.test(t.text), `table has ${t.rows} rows`);
  }),
);

// ---- Annotations
row('Annotations', 'annotations mode, start and stop (early access)', SPONSORS, (b) =>
  withPage(b, '', {}, async (page) => {
    const options = await page.evaluate(() => [...document.getElementById('selectSample').options].map((o) => o.value));
    await b.pick(page, options.find((o) => /Beethoven_AnDieFerneGeliebte\.xml/.test(o)));
    await page.click('#start-annotations-btn');
    await page.waitForFunction(() => window.osmd.annotationsModeOn === true, null, { timeout: 30000 });
    await page.waitForResponse((r) => /osmd-annotations-menu\.min\.js/.test(r.url()), { timeout: 15000 }).catch(() => {});
    ok(page.demo.responses.some((r) => /osmd-annotations-menu\.min\.js/.test(r.url) && r.status === 200), 'the annotations menu chunk did not load');
    await page.waitForFunction(() => { const p = document.querySelector('.annotation-ui-container'); return p && !p.classList.contains('hide') || document.querySelectorAll('.annotation-ui-container').length > 1; }, null, { timeout: 15000 }).catch(() => {});
    await page.click('#stop-annotations-btn');
    await page.waitForFunction(() => window.osmd.annotationsModeOn === false, null, { timeout: 15000 });
  }),
);

// ---- Debug
const BOXES = ['none', 'all', 'VexFlowMeasure', 'VexFlowGraphicalNote', 'VexFlowVoiceEntry', 'VexFlowStaffEntry', 'GraphicalLabel', 'VexFlowStaffLine', 'SystemLine', 'StaffLineActivitySymbol', 'VexFlowContinuousDynamicExpression'];
row('Debug', 'bounding boxes: none, all and nine kinds', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const values = await page.evaluate(() => [...document.getElementById('selectBounding').options].map((o) => o.value));
    ok(JSON.stringify(values) === JSON.stringify(BOXES), `bounding box menu lists ${values.join(', ')}`);
    await page.selectOption('#selectBounding', 'all');
    await page.click('#debug-re-render-btn');
    await b.settle(page);
    ok((await page.evaluate(() => window.osmd.DrawBoundingBox)) === 'all', 'the menu does not set DrawBoundingBox');
    const plain = await page.evaluate(() => document.querySelectorAll('#osmdCanvasDiv svg rect').length);
    await page.selectOption('#selectBounding', 'none');
    await page.click('#debug-re-render-btn');
    await b.settle(page);
    const none = await page.evaluate(() => document.querySelectorAll('#osmdCanvasDiv svg rect').length);
    ok(plain > none, `"All" draws ${plain} boxes, "None" ${none}`);
  }),
);

row('Debug', 'skyline and bottomline', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const base = await svgHtml(page);
    await toggle(page, 'skylineDebug');
    await b.settle(page);
    ok(await page.evaluate(() => window.osmd.DrawSkyLine === true), 'the skyline checkbox does nothing');
    const sky = await svgHtml(page);
    ok(sky !== base, 'no skyline in the score');
    await toggle(page, 'bottomlineDebug');
    await b.settle(page);
    ok(await page.evaluate(() => window.osmd.DrawBottomLine === true), 'the bottomline checkbox does nothing');
    ok((await svgHtml(page)) !== sky, 'no bottomline in the score');
  }),
);

row('Debug', 're-render and clear', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    await page.click('#debug-re-render-btn');
    await b.settle(page);
    ok(await page.evaluate(() => !!document.querySelector('#osmdCanvasDiv svg')), 're-render left no score');
    await page.click('#debug-clear-btn');
    await sleep(300);
    ok(await page.evaluate(() => !document.querySelector('#osmdCanvasDiv svg') || document.querySelector('#osmdCanvasDiv svg').childElementCount === 0), 'clear left the score on the page');
    await page.click('#debug-re-render-btn');
    await b.settle(page);
    ok(await page.evaluate(() => !!document.querySelector('#osmdCanvasDiv svg')), 're-render after clear brought no score back');
  }),
);

// ---- Info
row('Info', 'OSMD version', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const v = await page.evaluate(() => document.getElementById('versionDiv').textContent.trim());
    ok(/^OSMD Version: \d+\.\d+\.\d+/.test(v), `version line: "${v}"`);
  }),
);

row('Info', 'error line when a file fails', ALL, (b) =>
  withPage(b, '', {}, async (page) => {
    const visible = () => page.evaluate(() => { const tr = document.getElementById('error-tr'); return tr && tr.style.display !== 'none' ? document.getElementById('error-td').textContent.trim() : ''; });
    ok(!(await visible()), 'an error line shows before anything failed');
    await page.setInputFiles('#open-file-input', { name: 'broken.musicxml', mimeType: 'application/xml', buffer: Buffer.from('<score-partwise><part>this is not music') });
    await page.waitForFunction(() => { const tr = document.getElementById('error-tr'); return tr && tr.style.display !== 'none' && document.getElementById('error-td').textContent.trim(); }, null, { timeout: 20000 });
    ok(/error/i.test(await visible()), `error line says "${await visible()}"`);
    // a sample that can't be fetched fails the same way (openUrl, as links from other sites use it)
    await page.goto(page.url().split('?')[0] + '?openUrl=no-such-file.musicxml&endUrl');
    await page.waitForFunction(() => { const tr = document.getElementById('error-tr'); return tr && tr.style.display !== 'none' && document.getElementById('error-td').textContent.trim(); }, null, { timeout: 30000 });
  }),
);

// ---- URL parameters
const P = (name, builds, fn) => row('URL parameters', name, builds, fn);
const sampleFolderOf = (b, page) => {
  const first = page.demo.requests.find((u) => /\.(xml|musicxml|mxl)(\?|$)/i.test(u) && u.startsWith(b.url));
  return first.slice(b.url.length, first.lastIndexOf('/') + 1);
};
const displayed = (page, id) => page.evaluate((i) => { const el = document.getElementById(i); return !!el && getComputedStyle(el).display !== 'none'; }, id);

P('openUrl (ended with &endUrl)', ALL, async (b) => {
  const folder = await withPage(b, '', {}, (page) => sampleFolderOf(b, page));
  await withPage(b, `openUrl=${folder}Land_der_Berge.musicxml&endUrl`, {}, async (page) => {
    const t = await sheetTitle(page);
    ok(/Land der Berge|Land_der_Berge|Bundeshymne/i.test(t), `loaded "${t}"`);
  });
});
P('zoom', ALL, (b) =>
  withPage(b, 'zoom=2', {}, async (page) => {
    ok((await page.evaluate(() => document.getElementById('zoom-str-portrait').textContent.trim())) === '200%', 'zoom=2 does not start at 200%');
  }),
);
P('darkMode', ALL, (b) =>
  withPage(b, 'darkMode=1', {}, async (page) => {
    ok(await page.evaluate(() => window.osmd.EngravingRules.DarkModeEnabled === true), 'darkMode=1 does not start dark');
  }),
);
P('compactMode', ALL, async (b) => {
  const height = (page) => page.evaluate(() => +document.querySelector('#osmdCanvasDiv svg').getAttribute('height'));
  const normal = await withPage(b, '', {}, height);
  await withPage(b, 'compactMode=1', {}, async (page) => {
    const compact = await height(page);
    ok(compact < normal, `score is ${compact} high in compact mode, ${normal} otherwise`);
  });
});
P('backendType (canvas)', ALL, (b) =>
  withPage(b, 'backendType=canvas', {}, async (page) => {
    ok(await page.evaluate(() => !!document.querySelector('#osmdCanvasDiv canvas') && !document.querySelector('#osmdCanvasDiv svg')), 'backendType=canvas does not draw on a canvas');
  }),
);
P('pageFormat', ALL, (b) =>
  withPage(b, 'pageFormat=' + encodeURIComponent('A4 P'), {}, async (page) => {
    const f = await page.evaluate(() => ({ w: window.osmd.rules.PageFormat.width, h: window.osmd.rules.PageFormat.height }));
    ok(Math.abs(f.w / f.h - 210 / 297) < 0.02, `page is ${f.w} x ${f.h}`);
  }),
);
P('pageWidth and pageHeight', ALL, (b) =>
  withPage(b, 'pageWidth=200&pageHeight=100', {}, async (page) => {
    const f = await page.evaluate(() => ({ w: window.osmd.rules.PageFormat.width, h: window.osmd.rules.PageFormat.height }));
    ok(f.w === 200 && f.h === 100, `page is ${f.w} x ${f.h}`);
  }),
);
P('pageBackgroundColor', ALL, (b) =>
  withPage(b, 'pageBackgroundColor=ff0000', {}, async (page) => {
    ok((await page.evaluate(() => window.osmd.EngravingRules.PageBackgroundColor)) === '#ff0000', 'the page background color is not red');
  }),
);
P('singleHorizontalStaffline', ALL, (b) =>
  withPage(b, 'singleHorizontalStaffline=1', {}, async (page) => {
    const r = await page.evaluate(() => { const s = document.querySelector('#osmdCanvasDiv svg'); return { w: +s.getAttribute('width'), h: +s.getAttribute('height'), o: document.getElementById('osmdCanvasDiv').style.overflowX }; });
    ok(r.w > r.h * 2, `score is ${r.w} x ${r.h}, not one long line`);
    ok(r.o === 'auto', 'the canvas does not scroll sideways');
  }),
);
P('horizontalScrolling', ALL, (b) =>
  withPage(b, 'horizontalScrolling=1', {}, async (page) => {
    ok((await page.evaluate(() => document.getElementById('osmdCanvasDiv').style.overflowX)) === 'auto', 'the canvas does not scroll sideways');
  }),
);
P('measureRangeStart and measureRangeEnd', ALL, async (b) => {
  const measures = (page) => page.evaluate(() => document.querySelectorAll('#osmdCanvasDiv svg .vf-measure').length);
  const all = await withPage(b, '', {}, measures);
  await withPage(b, 'measureRangeStart=2&measureRangeEnd=3', {}, async (page) => {
    const r = await page.evaluate(() => ({ from: window.osmd.EngravingRules.MinMeasureToDrawIndex, to: window.osmd.EngravingRules.MaxMeasureToDrawIndex }));
    ok(r.from === 1 && r.to === 2, `range ${r.from} to ${r.to}`);
    const drawn = await measures(page);
    ok(drawn > 0 && drawn < all, `${drawn} measures drawn, ${all} without the range`);
  });
});
P('embedded and showControls', ALL, async (b) => {
  await withPage(b, '', {}, async (page) => ok(!(await displayed(page, 'optionalControls')), 'the compact controls show without embedded=1'));
  await withPage(b, 'embedded=1', {}, async (page) => ok(await displayed(page, 'optionalControls'), 'embedded=1 shows no compact controls'));
  await withPage(b, 'embedded=1&showControls=0', {}, async (page) => ok(!(await displayed(page, 'optionalControls')), 'showControls=0 does not hide them'));
});
P('showHeader', ALL, async (b) => {
  // on the page the build's title bar is off by default (the page has its heading)
  if (PAGES) {
    await withPage(b, '', {}, async (page) => ok(!(await displayed(page, 'header')), 'the build\'s title bar shows on the page by default'));
    await withPage(b, 'showHeader=1', {}, async (page) => ok(await displayed(page, 'header'), 'showHeader=1 shows no header'));
  } else await withPage(b, '', {}, async (page) => ok(await displayed(page, 'header'), 'no header by default'));
  await withPage(b, 'showHeader=0', {}, async (page) => ok(!(await displayed(page, 'header')), 'showHeader=0 keeps the header'));
});
P('showVersionHeader', ALL, async (b) => {
  await withPage(b, '', {}, async (page) => ok(await displayed(page, 'versionDiv'), 'no version line by default'));
  await withPage(b, 'showVersionHeader=0', {}, async (page) => ok(!(await displayed(page, 'versionDiv')), 'showVersionHeader=0 keeps the version line'));
});
const opacity = (page, id) => page.evaluate((i) => getComputedStyle(document.getElementById(i)).display === 'none' ? 'gone' : document.getElementById(i).style.opacity, id);
P('showZoomControl', ALL, async (b) => {
  await withPage(b, 'embedded=1', {}, async (page) => ok((await opacity(page, 'zoomControlsButtons-optional-column')) === '1', 'zoom control hidden with embedded=1'));
  await withPage(b, 'embedded=1&showZoomControl=0', {}, async (page) => ok((await opacity(page, 'zoomControlsButtons-optional-column')) !== '1', 'showZoomControl=0 keeps the zoom control'));
});
P('showPageFormatControl', ALL, async (b) => {
  await withPage(b, 'embedded=1', {}, async (page) => ok((await opacity(page, 'selectPageSize-optional-column')) === '1', 'page format control hidden with embedded=1'));
  await withPage(b, 'embedded=1&showPageFormatControl=0', {}, async (page) => ok((await opacity(page, 'selectPageSize-optional-column')) === 'gone', 'showPageFormatControl=0 keeps the page format control'));
});
P('showExportPdfControl', ALL, async (b) => {
  await withPage(b, 'embedded=1', {}, async (page) => ok((await opacity(page, 'print-pdf-btn-optional-column')) === '1', 'PDF control hidden with embedded=1'));
  await withPage(b, 'embedded=1&showExportPdfControl=0', {}, async (page) => ok((await opacity(page, 'print-pdf-btn-optional-column')) !== '1', 'showExportPdfControl=0 keeps the PDF control'));
});
P('overflow', ALL, (b) =>
  withPage(b, 'overflow=hidden', {}, async (page) => {
    ok((await page.evaluate(() => document.body.style.overflow)) === 'hidden', 'overflow=hidden is not applied to the page');
  }),
);
P('debugControls', ALL, async (b) => {
  await withPage(b, '', {}, async (page) => ok(await displayed(page, 'divControls'), 'no side panel by default'));
  await withPage(b, 'debugControls=0', {}, async (page) => ok(!(await displayed(page, 'divControls')), 'debugControls=0 keeps the side panel'));
});
P('braille', SPONSORS, (b) =>
  withPage(b, 'braille=1', {}, async (page) => {
    ok(await page.evaluate(() => document.getElementById('braille-show-checkbox').checked), 'braille=1 does not tick "Show Music Braille"');
    await page.waitForFunction(() => /[⠀-⣿]/.test(document.getElementById('brailleContainer')?.innerText ?? ''), null, { timeout: 20000 });
  }),
);
P('dynamics', SPONSORS, async (b) => {
  await withPage(b, '', {}, async (page) => ok(!(await displayed(page, 'dynamicsSettingsColumn')), 'the dynamics settings show without dynamics=1'));
  await withPage(b, 'dynamics=1', {}, async (page) => ok(await displayed(page, 'dynamicsSettingsColumn'), 'dynamics=1 shows no dynamics settings'));
});

// ---------------------------------------------------------------------------------------------
// what a machine can't tell, and what a person does instead

const BY_HAND = [
  ['Playback', 'unmute button for iOS', 'Needs a real iPhone or iPad with the ring switch on silent: the build only mutes through the mixer buttons (checked above) and playDummySound on the first tap. Open a build in Safari on iOS with the switch on silent, press Play, and hear it.'],
  ['Playback / Export', 'the sound itself', 'Nobody judges audio here: the checks prove that playback starts, pauses and stops and that WAV and MP3 files of the right type and size come out. A person plays a sample and listens once.'],
];

// ---------------------------------------------------------------------------------------------
// serving checks (not rows of the checklist): the files are what the manifests say, at the right addresses

async function serving(base, results) {
  const check = (name, fn) =>
    results.push(
      fn().then(
        () => ({ name, pass: true }),
        (e) => ({ name, pass: false, why: e.message }),
      ),
    );
  const get = async (p, headers = {}) => {
    const res = await fetch(base + p, { headers, redirect: 'manual' });
    return { status: res.status, headers: res.headers, buf: Buffer.from(await res.arrayBuffer()) };
  };
  for (const [key, folder] of Object.entries(FOLDERS)) {
    const dir = `${BASE_PATH}/${folder}/`;
    check(`${key}: the folder answers 200 and index.html reaches the same page`, async () => {
      const a = await get(dir);
      let c = await get(dir + 'index.html');
      ok(a.status === 200, `folder ${a.status}`);
      // here index.html goes to its folder in one hop (a 301 from the redirect map; without that
      // rule the asset layer's 307); WordPress answers 200
      if ([301, 307, 308].includes(c.status)) {
        const to = new URL(c.headers.get('location'), base).pathname;
        ok(to === dir, `index.html redirects to ${to}, not to its folder`);
        c = await get(to);
      }
      ok(c.status === 200 && sha(a.buf) === sha(c.buf), `index.html ends on ${c.status}, ${sha(a.buf) === sha(c.buf) ? 'same' : 'different'} page`);
    });
    check(`${key}: the language redirect never moves a file`, async () => {
      for (const lang of ['de-AT,de;q=0.9', 'ja', 'fr-FR']) {
        for (const p of [dir, dir + 'demo.min.js', dir + 'samples/Land_der_Berge.musicxml']) {
          const r = await get(p, { 'accept-language': lang });
          ok(r.status === 200, `${p} with ${lang} answers ${r.status}`);
        }
      }
    });
  }
}

// ---------------------------------------------------------------------------------------------
// run

async function main() {
  const started = Date.now();
  if (LIVE && PAGES) throw new Error('--pages runs against the local build: the live site frames nothing in its pages');
  const site = LIVE ? { base: 'https://opensheetmusicdisplay.org', close: async () => {} } : await startSite();
  const urls = Object.fromEntries(Object.entries(FOLDERS).map(([k, f]) => [k, PAGES ? `${site.base}${PAGE_PATHS[k]}` : `${site.base}${BASE_PATH}/${f}/`]));
  urls.public = PUBLIC_DEMO;
  // the public demo is not one of this site's pages
  const names = ALL.filter((n) => (!only.length || only.includes(n)) && !(PAGES && n === 'public'));
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
  const rows = ROWS.filter((r) => !rowFilter || `${r.area} ${r.feature}`.toLowerCase().includes(rowFilter));

  const servingResults = [];
  if (!LIVE && !PAGES && !rowFilter) serving(site.base, servingResults);

  // one builder per build, rows in order inside it; the builds run side by side
  const results = new Map(); // `${rowIndex}:${build}` -> { pass, why }
  await Promise.all(
    names.map(async (name) => {
      const build = new Build(name, urls[name], browser);
      for (const [i, r] of rows.entries()) {
        if (!r.builds.includes(name)) continue;
        let res;
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            await r.fn(build);
            res = { pass: true };
            break;
          } catch (e) {
            res = { pass: false, why: String(e.message || e).split('\n')[0].slice(0, 300) };
            if (/Target (page|closed)|net::|Timeout/.test(res.why) === false) break; // a real finding: don't retry
          }
        }
        results.set(`${i}:${name}`, res);
      }
    }),
  );
  const serv = await Promise.all(servingResults);
  const baseline = !LIVE && existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')).crosses : [];
  const known = new Set(baseline.map((c) => `${c.row}|${c.build}`));
  const found = []; // every cross of this run
  await browser.close();
  await site.close();

  // report
  const w = Math.max(...rows.map((r) => `${r.area}: ${r.feature}`.length)) + 2;
  const cols = names.map((n) => n.padEnd(9)).join('');
  console.log(`\nDemo parity: ${LIVE ? 'the live WordPress site' : PAGES ? "this site's demo pages, the builds running in the page (local Worker)" : 'this site (local Worker)'}${PAGES ? '' : `; public demo ${PUBLIC_DEMO}`}\n`);
  console.log('Row'.padEnd(w) + cols);
  let crosses = 0;
  let fresh = 0; // crosses the live site doesn't have
  let ticks = 0;
  const why = [];
  for (const [i, r] of rows.entries()) {
    let line = `${r.area}: ${r.feature}`.padEnd(w);
    for (const n of names) {
      const res = results.get(`${i}:${n}`);
      if (!res) line += '-'.padEnd(9);
      else if (res.pass) (line += '✔'.padEnd(9), ticks++);
      else {
        const name = `${r.area}: ${r.feature}`;
        const alsoLive = known.has(`${name}|${n}`);
        line += (alsoLive ? '✘*' : '✘').padEnd(9);
        crosses++;
        if (!alsoLive) fresh++;
        found.push({ row: name, build: n, why: res.why });
        why.push(`  ✘${alsoLive ? '*' : ' '} ${name} [${n}]: ${res.why}`);
      }
    }
    console.log(line);
  }
  if (serv.length) {
    console.log('\nServing:');
    for (const s of serv) {
      console.log(`  ${s.pass ? '✔' : '✘'} ${s.name}`);
      if (!s.pass) (crosses++, fresh++, why.push(`  ✘  serving: ${s.name}: ${s.why}`));
    }
  }
  if (why.length) console.log('\nCrosses' + (known.size ? ' (* = the live site has it too)' : '') + ':\n' + why.join('\n'));
  console.log('\nNot checkable by machine (not ticked):');
  for (const [area, feature, how] of BY_HAND) console.log(`  - ${area}: ${feature}. ${how}`);
  console.log(`\n${ticks} ticks, ${crosses} crosses${known.size ? ` (${crosses - fresh} also on the live site, ${fresh} not)` : ''}, ${Math.round((Date.now() - started) / 1000)} s`);
  if (LIVE && WRITE_BASELINE && !PAGES && !only.length && !rowFilter) {
    writeFileSync(BASELINE, JSON.stringify({ checkedAt: new Date().toISOString().slice(0, 10), site: 'https://opensheetmusicdisplay.org', crosses: found }, null, 2) + '\n');
    console.log(`wrote ${path.relative(root, BASELINE)}`);
  }
  rmSync(SCRATCH, { recursive: true, force: true });
  process.exit(STRICT ? (crosses ? 1 : 0) : fresh ? 1 : 0);
}

await main();
