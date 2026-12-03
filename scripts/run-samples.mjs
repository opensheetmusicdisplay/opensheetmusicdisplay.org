// Runs every code sample of /docs/ (samples/, listed in samples/samples.json) against the
// opensheetmusicdisplay package installed in samples/node_modules, so a breaking OSMD release fails
// CI and not a visitor who copies the code.
//
//   npm ci --prefix samples        once (CI also installs opensheetmusicdisplay@latest on top)
//   npm run samples                all samples
//   npm run samples -- react       only those whose name contains "react"
//
// Each sample runs in its own Node process. Browser samples run in jsdom with the setup of OSMD's
// own browserless renderer (test/Util/generateImages_browserless.mjs: window, document,
// HTMLElement, HTMLAnchorElement, XMLHttpRequest, DOMParser and Node as globals, and an
// offsetWidth, since jsdom lays nothing out). A bare `import ... from 'opensheetmusicdisplay'`
// resolves to the package's named exports, as a bundler does. Score files are served to jsdom
// from samples/fixtures/ and public/scores/: the run makes no network request.
//
// A sample marked `needs` in samples.json (e.g. "3.0.0") waits for that release: while the
// installed version is lower it still runs, and has to fail (else its marker is wrong); it is
// reported as waiting, with its error. From that version on it has to pass, so nothing is
// skipped on 3.0 or later. Facts the guides state without a code block (`fact:` below) are
// checked the same way.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const samplesDir = join(root, 'samples');
const cacheDir = join(samplesDir, 'node_modules', '.cache', 'osmd-samples');
const requireSamples = createRequire(join(samplesDir, 'package.json'));
const ORIGIN = 'https://samples.test';
const FIXTURES = {
  '/my-score.musicxml': join(samplesDir, 'fixtures', 'c-major-scale.musicxml'),
  '/a.musicxml': join(samplesDir, 'fixtures', 'c-major-scale.musicxml'),
  '/b.musicxml': join(root, 'public', 'scores', 'clementi-sonatina-op36-1.musicxml'),
};
const TITLE_A = 'C major scale';
const TITLE_B = 'Sonatina';
const CDN = 'https://cdn.jsdelivr.net/npm/opensheetmusicdisplay/build/opensheetmusicdisplay.min.js';

// ---------------------------------------------------------------------------------------------
// Helpers for the checks (they run in the child process)

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const read = (file) => readFileSync(join(samplesDir, file), 'utf8');

async function waitFor(condition, what, ms = 15000) {
  const start = Date.now();
  while (!condition()) {
    if (Date.now() - start > ms) throw new Error(`timed out after ${ms} ms waiting for ${what}`);
    await new Promise((r) => setTimeout(r, 20));
  }
}

/** Serves the fixtures and the CDN build to jsdom; every other request gets a 404. */
function interceptor(jsdom) {
  return jsdom.requestInterceptor((request) => {
    const url = new URL(request.url);
    if (request.url === CDN) {
      const file = requireSamples.resolve('opensheetmusicdisplay/build/opensheetmusicdisplay.min.js');
      return new Response(readFileSync(file), { headers: { 'Content-Type': 'text/javascript' } });
    }
    if (url.origin === ORIGIN && FIXTURES[url.pathname]) {
      return new Response(readFileSync(FIXTURES[url.pathname]), { headers: { 'Content-Type': 'application/xml' } });
    }
    return new Response('not served by run-samples', { status: 404 });
  });
}

/**
 * A page in jsdom, with OSMD's browserless setup as globals. `everything`: also every other name
 * of the window (the frameworks reach for more of the DOM than OSMD does).
 */
function browser(html = '<div id="score"></div>', { everything = false, runScripts } = {}) {
  const jsdom = requireSamples('jsdom');
  const dom = new jsdom.JSDOM(`<!DOCTYPE html><html><body>${html}</body></html>`, {
    url: `${ORIGIN}/`,
    pretendToBeVisual: true,
    runScripts,
    resources: { interceptors: [interceptor(jsdom)] },
  });
  const { window } = dom;
  // As in generateImages_browserless.mjs: a width for every element, which jsdom doesn't lay out.
  Object.defineProperty(window.HTMLElement.prototype, 'offsetWidth', { configurable: true, get: () => 1000 });
  const names = ['window', 'document', 'HTMLElement', 'HTMLAnchorElement', 'XMLHttpRequest', 'DOMParser', 'Node'];
  if (everything) {
    for (const name of Object.getOwnPropertyNames(window)) if (!(name in globalThis)) names.push(name);
    // Node has its own of these; the DOM's elements only take jsdom's.
    names.push('navigator', 'Event', 'EventTarget', 'CustomEvent');
  }
  for (const name of names) {
    const value = name === 'window' ? window : window[name];
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  }
  return window;
}

/** The package as a bundler shows it: its named exports for `import { X } from 'opensheetmusicdisplay'`. */
let osmdModule;
async function useOsmdAsBundler() {
  const { registerHooks } = await import('node:module');
  assert(typeof registerHooks === 'function', 'needs Node 22.15 or newer (module.registerHooks)');
  osmdModule = requireSamples('opensheetmusicdisplay');
  globalThis.__osmdModule = osmdModule;
  const names = Object.keys(osmdModule).filter((n) => /^[A-Za-z_$][\w$]*$/.test(n) && n !== 'default');
  const source = `const m = globalThis.__osmdModule;\nexport default m;\n${names
    .map((n) => `export const ${n} = m.${n};`)
    .join('\n')}\n`;
  registerHooks({
    resolve(specifier, context, next) {
      if (specifier === 'opensheetmusicdisplay') return { url: 'osmd-samples:opensheetmusicdisplay', shortCircuit: true };
      return next(specifier, context);
    },
    load(url, context, next) {
      if (url === 'osmd-samples:opensheetmusicdisplay') return { format: 'module', source, shortCircuit: true };
      return next(url, context);
    },
  });
  return osmdModule;
}

/** Writes code into the cache (inside samples/node_modules, so its imports resolve) and imports it. */
async function importCode(name, code) {
  const file = join(cacheDir, name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, code);
  return import(`${pathToFileURL(file).href}?${Date.now()}`);
}

/** A sample that creates `const osmd` at the top level: run it, and get that instance back. */
async function runPage(file) {
  const code = read(file);
  assert(/\bconst osmd\b/.test(code), `${file} has no const osmd`);
  const module = await importCode(file.replace(/\.\w+$/, '.page.mjs'), `${code}\nexport { osmd };\n`);
  return module.osmd;
}

/** A snippet that continues on an `osmd` (and may import names first): run it on `osmd`. */
async function runSnippet(file, osmd) {
  const lines = read(file).split('\n');
  const imports = [];
  while (lines.length && (/^import\b/.test(lines[0]) || lines[0].trim() === '')) {
    const line = lines.shift();
    if (line.trim()) imports.push(line);
  }
  const logs = [];
  const console = { log: (...args) => logs.push(args), error: (...args) => logs.push(['error', ...args]) };
  const module = await importCode(
    file.replace(/\.\w+$/, '.snippet.mjs'),
    `${imports.join('\n')}\nexport default async function (osmd, console) {\n${lines.join('\n')}\n}\n`
  );
  await module.default(osmd, console);
  return logs;
}

const pages = (el = document) => el.querySelectorAll('svg[id^="osmdSvgPage"]');
const drawnText = (el = document) => [...el.querySelectorAll('svg text')].map((t) => t.textContent).join(' ');

/** The installed OSMD's first page of `score.js` on index.html, ready for a snippet. */
async function firstScore() {
  const html = read('getting-started/index.html').replace(/<script[^>]*><\/script>/g, '');
  browser(html);
  await useOsmdAsBundler();
  const osmd = await runPage('getting-started/score.js');
  assert(pages().length === 1, 'getting-started/score.js drew no page');
  return osmd;
}

function checkInstall(file) {
  const command = read(file).trim();
  const match = command.match(/^npm install ((?:[@\w./-]+ ?)+)$/);
  assert(match, `${file} is not one npm install command`);
  const { dependencies = {}, devDependencies = {} } = JSON.parse(read('package.json'));
  for (const pkg of match[1].split(' ')) {
    assert(pkg in dependencies || pkg in devDependencies, `${pkg} is not in samples/package.json, so CI doesn't run against it`);
  }
}

/**
 * The lifecycle a framework component has to get right: a score, then another (the first OSMD
 * instance destroyed), then unmounted (every instance destroyed, nothing of OSMD left in the
 * page). Counts the instances the component makes through setOptions(), which the constructor calls.
 */
async function lifecycle({ mount, update, unmount }) {
  const proto = osmdModule.OpenSheetMusicDisplay.prototype;
  const instances = new Set();
  const setOptions = proto.setOptions;
  proto.setOptions = function (...args) {
    instances.add(this);
    return setOptions.apply(this, args);
  };
  let destroyed = 0;
  const destroy = proto.destroy;
  if (destroy) {
    proto.destroy = function (...args) {
      destroyed++;
      return destroy.apply(this, args);
    };
  }
  const errors = [];
  const consoleError = console.error;
  console.error = (...args) => {
    errors.push(args.map(String).join(' '));
    consoleError(...args);
  };

  await mount('/a.musicxml');
  await waitFor(() => drawnText().includes(TITLE_A), `"${TITLE_A}" drawn`);
  assert(pages().length === 1, `${pages().length} pages after the first score, not 1`);
  const before = destroyed;
  await update('/b.musicxml');
  await waitFor(() => drawnText().includes(TITLE_B), `"${TITLE_B}" drawn after the url changed`);
  assert(!drawnText().includes(TITLE_A), 'the first score is still drawn');
  assert(destroyed === before + 1, `${destroyed - before} instances destroyed when the url changed, not 1`);
  await unmount();
  assert(pages().length === 0, 'OSMD pages left in the document after unmounting');
  assert(!document.querySelector('img[id^="cursorImg"]'), 'a cursor image left in the document');
  const alive = [...instances].filter((osmd) => !osmd.destroyed);
  assert(alive.length === 0, `${alive.length} of ${instances.size} OSMD instances not destroyed`);
  assert(errors.length === 0, `console.error: ${errors[0]}`);
  console.error = consoleError;
  return `${instances.size} instances made, all destroyed`;
}

async function transpile(file, options) {
  const ts = requireSamples('typescript');
  const out = ts.transpileModule(read(file), {
    fileName: file,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, ...options },
  });
  return out.outputText;
}

// ---------------------------------------------------------------------------------------------
// The checks: one per sample in samples.json, plus the facts the guides state in words.

const checks = {
  'getting-started/install.sh': async () => checkInstall('getting-started/install.sh'),

  'getting-started/index.html': async () => {
    const window = browser(read('getting-started/index.html'));
    assert(window.document.getElementById('score'), 'no element with id "score"');
    const script = window.document.querySelector('script[type="module"]');
    assert(script?.getAttribute('src') === './score.js', 'no module script ./score.js');
  },

  'getting-started/score.js': async () => {
    await firstScore();
    assert(drawnText().includes(TITLE_A), 'the title is not drawn');
    const notes = document.querySelectorAll('#score .vf-stavenote').length;
    assert(notes === 8, `${notes} notes drawn, not 8`);
    return `${notes} notes drawn`;
  },

  'getting-started/no-bundler.html': async () => {
    const window = browser(read('getting-started/no-bundler.html'), { runScripts: 'dangerously' });
    await waitFor(() => pages(window.document).length === 1, 'a page drawn');
    assert(drawnText(window.document).includes(TITLE_A), 'the title is not drawn');
  },

  'getting-started/zoom.js': async () => {
    const osmd = await firstScore();
    const width = osmd.GraphicSheet.MusicPages[0].PositionAndShape.Size.width;
    await runSnippet('getting-started/zoom.js', osmd);
    assert(osmd.Zoom === 0.8, `Zoom is ${osmd.Zoom}`);
    const ratio = osmd.GraphicSheet.MusicPages[0].PositionAndShape.Size.width / width;
    assert(Math.abs(ratio - 1.25) < 0.01, `room per line changed by ${ratio}, not 1.25`);
    assert(pages().length === 1, 'not drawn again');
  },

  'cursor/cursor.js': async () => {
    const osmd = await firstScore();
    const logs = await runSnippet('cursor/cursor.js', osmd);
    assert(JSON.stringify(logs) === JSON.stringify([[['D4']]]), `logged ${JSON.stringify(logs)}`);
    assert(osmd.cursor.Iterator.CurrentMeasureIndex === 0 && osmd.cursor.Iterator.currentTimeStamp.RealValue === 0, 'not back at the start');
    const image = document.querySelector('img[id^="cursorImg"]');
    assert(image && image.style.display !== 'none', 'no cursor shown');
    return `logged ${JSON.stringify(logs[0][0])}`;
  },

  'cursor/walk.js': async () => {
    const osmd = await firstScore();
    const logs = await runSnippet('cursor/walk.js', osmd);
    const expected = ['1 C4', '1 D4', '1 E4', '1 F4', '2 G4', '2 A4', '2 B4', '2 C5'];
    const got = logs.map((args) => args.join(' '));
    assert(JSON.stringify(got) === JSON.stringify(expected), `logged ${JSON.stringify(got)}`);
    return `${got.length} steps`;
  },

  'options/options.js': async () => {
    browser();
    await useOsmdAsBundler();
    const osmd = await runPage('options/options.js');
    assert(pages().length >= 1, 'no page drawn');
    const page = pages()[0];
    const ratio = Number(page.getAttribute('height')) / Number(page.getAttribute('width'));
    assert(Math.abs(ratio - 297 / 210) < 0.01, `page ratio ${ratio}, not A4 portrait`);
    assert(!drawnText().includes(TITLE_A), 'the title is drawn');
    assert(!drawnText().includes('Piano'), 'the part name is drawn');
    assert(osmd.EngravingRules.PageFormat.idString === 'A4_P', 'page format not A4_P');
  },

  'options/set-options.js': async () => {
    const osmd = await firstScore();
    assert(osmd.EngravingRules.RenderMeasureNumbers, 'measure numbers off before');
    await runSnippet('options/set-options.js', osmd);
    assert(osmd.EngravingRules.DefaultColorMusic === '#FFFFFF', `music color ${osmd.EngravingRules.DefaultColorMusic}`);
    assert(osmd.EngravingRules.PageBackgroundColor === '#000000', `background ${osmd.EngravingRules.PageBackgroundColor}`);
    assert(osmd.EngravingRules.RenderMeasureNumbers === false, 'measure numbers still on');
    assert(pages().length === 1, 'not drawn again');
  },

  'options/on-render.js': async () => {
    browser();
    await useOsmdAsBundler();
    const osmd = await runPage('options/on-render.js');
    const clickFirstNote = () => {
      const note = document.querySelector('#score .vf-stavenote');
      note.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
      return note.classList.contains('selected');
    };
    assert(clickFirstNote(), 'a note took no click after the first render');
    osmd.render();
    assert(clickFirstNote(), 'a note took no click after the second render');
  },

  'transposition/transpose.js': async () => {
    const osmd = await firstScore();
    await runSnippet('transposition/transpose.js', osmd);
    const note = osmd.GraphicSheet.MeasureList[0][0].staffEntries[0].graphicalVoiceEntries[0].notes[0];
    const drawn = note.sourceNote.TransposedPitch?.ToStringShort(3);
    assert(drawn === 'Eb4', `the first note is drawn as ${drawn}, not Eb4`);
    return `C4 drawn as ${drawn}`;
  },

  'transposition/instrument.js': async () => {
    const osmd = await firstScore();
    await runSnippet('transposition/transpose.js', osmd);
    await runSnippet('transposition/instrument.js', osmd);
    const note = osmd.GraphicSheet.MeasureList[0][0].staffEntries[0].graphicalVoiceEntries[0].notes[0];
    const drawn = note.sourceNote.TransposedPitch?.ToStringShort(3);
    assert(drawn === 'Db4', `the first note is drawn as ${drawn}, not Db4`);
    return `C4 drawn as ${drawn}`;
  },

  'node/install.sh': async () => checkInstall('node/install.sh'),

  'node/render.mjs': async () => {
    const results = [];
    for (const ext of ['svg', 'png']) {
      const output = join(cacheDir, `node-render.${ext}`);
      mkdirSync(cacheDir, { recursive: true });
      const { code, out } = await run(process.execPath, [join(samplesDir, 'node', 'render.mjs'), FIXTURES['/b.musicxml'], output]);
      assert(code === 0, `node render.mjs … .${ext} exited with ${code}: ${out.slice(-500)}`);
      const data = readFileSync(output);
      if (ext === 'svg') {
        const svg = data.toString('utf8');
        assert(svg.startsWith('<svg') && svg.includes('xmlns="http://www.w3.org/2000/svg"'), 'not a standalone SVG');
        assert(svg.includes(TITLE_B), 'the title is not in the SVG');
        results.push(`SVG ${Math.round(data.length / 1024)} KB`);
      } else {
        assert(data.subarray(1, 4).toString() === 'PNG', 'not a PNG');
        const width = data.readUInt32BE(16);
        const height = data.readUInt32BE(20);
        assert(width === 1200 && height > 1000, `PNG ${width} x ${height}`);
        results.push(`PNG ${width} x ${height}`);
      }
    }
    return results.join(', ');
  },

  'react/ScoreView.jsx': async () => {
    browser('<div id="app"></div>', { everything: true });
    await useOsmdAsBundler();
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    const React = requireSamples('react');
    const { createRoot } = requireSamples('react-dom/client');
    const { ScoreView } = await importCode('react/ScoreView.mjs', await transpile('react/ScoreView.jsx', { jsx: 4 /* react-jsx */ }));
    const root = createRoot(document.getElementById('app'));
    const show = (url) =>
      React.act(() => root.render(React.createElement(React.StrictMode, null, React.createElement(ScoreView, { url }))));
    return lifecycle({ mount: show, update: show, unmount: () => React.act(() => root.unmount()) });
  },

  'vue/ScoreView.vue': async () => {
    browser('<div id="app"></div>', { everything: true });
    await useOsmdAsBundler();
    const { parse, compileScript } = requireSamples('vue/compiler-sfc');
    const { descriptor, errors } = parse(read('vue/ScoreView.vue'), { filename: 'ScoreView.vue' });
    assert(errors.length === 0, `SFC: ${errors[0]}`);
    const script = compileScript(descriptor, { id: 'score-view', inlineTemplate: true });
    const ScoreView = (await importCode('vue/ScoreView.mjs', script.content)).default;
    const vue = await import(pathToFileURL(requireSamples.resolve('vue')).href);
    const url = vue.ref('');
    const app = vue.createApp({ render: () => vue.h(ScoreView, { url: url.value }) });
    app.config.warnHandler = (message) => console.error(`Vue warning: ${message}`);
    return lifecycle({
      mount: async (u) => {
        url.value = u;
        app.mount('#app');
      },
      update: async (u) => {
        url.value = u;
        await vue.nextTick();
      },
      unmount: async () => app.unmount(),
    });
  },

  'svelte/ScoreView.svelte': async () => {
    browser('<div id="app"></div>', { everything: true });
    await useOsmdAsBundler();
    const compiler = requireSamples('svelte/compiler');
    const component = compiler.compile(read('svelte/ScoreView.svelte'), { filename: 'ScoreView.svelte', generate: 'client' });
    const ScoreView = (await importCode('svelte/ScoreView.mjs', component.js.code)).default;
    // Props the test can change, as a parent component's state would.
    const state = compiler.compileModule("export const props = $state({ url: '' });", { filename: 'props.svelte.js', generate: 'client' });
    const { props } = await importCode('svelte/props.mjs', state.js.code);
    const svelte = await import(pathToFileURL(requireSamples.resolve('svelte')).href);
    let instance;
    return lifecycle({
      mount: async (u) => {
        props.url = u;
        instance = svelte.mount(ScoreView, { target: document.getElementById('app'), props });
        svelte.flushSync();
      },
      update: async (u) => {
        props.url = u;
        svelte.flushSync();
      },
      unmount: async () => svelte.unmount(instance),
    });
  },

  'angular/score-view.component.ts': async () => {
    // Compiled ahead of time by Angular's own compiler (ngtsc, as `ng build` does), strict and with
    // strict template checks, against the installed OSMD's types. The site's own type check
    // (tsconfig.json) leaves samples/ out: this is the one that checks the file.
    const ts = requireSamples('typescript');
    const source = read('angular/score-view.component.ts');
    const dir = join(cacheDir, 'angular');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'score-view.component.ts'), source);
    const ngc = await import(pathToFileURL(requireSamples.resolve('@angular/compiler-cli')).href);
    const { diagnostics } = ngc.performCompilation({
      rootNames: [join(dir, 'score-view.component.ts')],
      options: {
        strict: true,
        noImplicitOverride: true,
        noImplicitReturns: true,
        strictTemplates: true,
        strictInjectionParameters: true,
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ES2022,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
        types: [],
        skipLibCheck: true,
        outDir: dir,
        rootDir: dir,
      },
    });
    const errors = diagnostics.filter((d) => d.category === ts.DiagnosticCategory.Error);
    assert(errors.length === 0, `compile errors: ${errors.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')).join('; ')}`);
    const compiled = join(dir, 'score-view.component.mjs');
    writeFileSync(compiled, readFileSync(join(dir, 'score-view.component.js')));

    browser('<div id="app"></div>', { everything: true });
    await useOsmdAsBundler();
    const core = await import(pathToFileURL(requireSamples.resolve('@angular/core')).href);
    const { createApplication } = await import(pathToFileURL(requireSamples.resolve('@angular/platform-browser')).href);
    const { ScoreView } = await import(pathToFileURL(compiled).href);
    const app = await createApplication({ providers: [core.provideZonelessChangeDetection()] });
    let ref;
    const result = await lifecycle({
      mount: async (u) => {
        ref = core.createComponent(ScoreView, { environmentInjector: app.injector, hostElement: document.getElementById('app') });
        ref.setInput('url', u);
        app.attachView(ref.hostView);
        app.tick();
      },
      update: async (u) => {
        ref.setInput('url', u);
        app.tick();
      },
      unmount: async () => {
        app.detachView(ref.hostView);
        ref.destroy();
      },
    });
    app.destroy();
    return `compiled by ngtsc; ${result}`;
  },

  // Facts the guides state in words. Not shown on a page, so not in samples.json.

  'fact: Zoom stays set across load() (3.0)': async () => {
    browser();
    const { OpenSheetMusicDisplay } = await useOsmdAsBundler();
    const osmd = new OpenSheetMusicDisplay('score');
    osmd.Zoom = 0.5;
    await osmd.load(`${ORIGIN}/a.musicxml`);
    osmd.render();
    assert(osmd.Zoom === 0.5, `Zoom is ${osmd.Zoom} after load()`);
  },

  'fact: each instance has its own transpose calculator (3.0)': async () => {
    browser('<div id="a"></div><div id="b"></div>');
    const { OpenSheetMusicDisplay, IntervalTransposeCalculator } = await useOsmdAsBundler();
    const a = new OpenSheetMusicDisplay('a');
    const b = new OpenSheetMusicDisplay('b');
    b.TransposeCalculator = new IntervalTransposeCalculator();
    assert(a.TransposeCalculator === undefined, 'setting one instance\'s calculator set the other\'s too');
  },

  'fact: a load() replaced by another is rejected with an AbortError (3.0)': async () => {
    browser();
    const { OpenSheetMusicDisplay } = await useOsmdAsBundler();
    const osmd = new OpenSheetMusicDisplay('score');
    const first = osmd.load(`${ORIGIN}/b.musicxml`);
    const second = osmd.load(`${ORIGIN}/a.musicxml`);
    const error = await first.then(() => undefined, (e) => e);
    assert(error?.name === 'AbortError', `the first load() ended with ${error?.name ?? 'success'}`);
    await second;
    osmd.render();
    assert(drawnText().includes(TITLE_A), 'the second score is not drawn');
  },

  'fact: render() skips a container without width (3.0)': async () => {
    browser();
    const { OpenSheetMusicDisplay } = await useOsmdAsBundler();
    const container = document.getElementById('score');
    Object.defineProperty(container, 'offsetWidth', { configurable: true, value: 0 });
    const osmd = new OpenSheetMusicDisplay(container, { autoResize: false });
    await osmd.load(`${ORIGIN}/a.musicxml`);
    osmd.render();
    assert(pages().length === 0, 'a page was drawn into a container without width');
  },

  'fact: destroy() leaves the container and ends the instance (3.0)': async () => {
    browser('<div id="score"><p id="mine">mine</p></div>');
    const { OpenSheetMusicDisplay } = await useOsmdAsBundler();
    const osmd = new OpenSheetMusicDisplay('score');
    await osmd.load(`${ORIGIN}/a.musicxml`);
    osmd.render();
    osmd.cursor.show();
    osmd.destroy();
    const container = document.getElementById('score');
    assert(container.children.length === 1 && container.firstElementChild.id === 'mine', 'OSMD left elements, or took the app\'s');
    const error = await osmd.load(`${ORIGIN}/a.musicxml`).then(() => undefined, (e) => e);
    assert(error, 'load() works after destroy()');
  },
};

/** Which facts wait for which version (the samples' come from samples.json). */
const factNeeds = (name) => (/\(3\.0\)$/.test(name) ? '3.0.0' : undefined);

// ---------------------------------------------------------------------------------------------
// The child: runs one check.

function run(command, args, options = {}) {
  return new Promise((resolvePromise) => {
    const child = spawn(command, args, { cwd: root, ...options });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    const timer = setTimeout(() => child.kill('SIGKILL'), 90_000);
    child.on('close', (code, signal) => {
      clearTimeout(timer);
      resolvePromise({ code: signal ? `killed (${signal}, 90 s)` : code, out });
    });
  });
}

if (process.argv[2] === '--child') {
  const name = process.argv[3];
  try {
    const detail = await checks[name]();
    process.stdout.write(`\n##RESULT ${JSON.stringify({ ok: true, detail: detail ?? '' })}\n`);
    process.exit(0);
  } catch (error) {
    // Only the message: OSMD's build is minified into one line, which a stack would print whole.
    const first = error?.errors?.[0] ?? error; // React's act() throws an AggregateError
    const message = (String(first?.message || first?.name || first).split('\n')[0] || 'an error without a message').slice(0, 300);
    process.stdout.write(`\n##RESULT ${JSON.stringify({ ok: false, detail: message })}\n`);
    process.exit(1);
  }
}

// ---------------------------------------------------------------------------------------------
// The parent: lists, runs and judges.

const filter = process.argv[2];
if (!existsSync(join(samplesDir, 'node_modules'))) {
  console.error('samples/node_modules is missing: run npm ci --prefix samples first.');
  process.exit(2);
}
const manifest = JSON.parse(read('samples.json'));
delete manifest.$comment;
const installed = JSON.parse(readFileSync(requireSamples.resolve('opensheetmusicdisplay/package.json'), 'utf8')).version;

/** Compares x.y.z only: a prerelease of 3.0.0 (3.0.0-beta, a develop build) counts as 3.0.0. */
const core = (v) => v.split(/[-+]/)[0].split('.').map(Number);
const atLeast = (version, wanted) => {
  const [a, b] = [core(version), core(wanted)];
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return true;
};

// Every file in samples/ is a sample with an entry and a check, and every entry has its file.
const problems = [];
const listed = new Set(Object.keys(manifest));
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const rel = relative(samplesDir, path).split('\\').join('/');
    if (entry.isDirectory()) {
      if (!['node_modules', 'fixtures'].includes(entry.name)) walk(path);
    } else if (dir !== samplesDir) {
      if (!listed.has(rel)) problems.push(`samples/${rel} is not in samples/samples.json`);
    }
  }
}
walk(samplesDir);
for (const name of listed) {
  if (!existsSync(join(samplesDir, name))) problems.push(`samples.json lists ${name}, which doesn't exist`);
  if (!checks[name]) problems.push(`${name} has no check in scripts/run-samples.mjs`);
}
for (const name of Object.keys(checks)) {
  if (!name.startsWith('fact: ') && !listed.has(name)) problems.push(`the check ${name} has no entry in samples.json`);
}

const names = Object.keys(checks).filter((n) => !filter || n.includes(filter));
console.log(`Samples: ${names.length} checks against opensheetmusicdisplay ${installed} (Node ${process.versions.node})\n`);

const results = new Map();
const queue = [...names];
const started = Date.now();
async function worker() {
  while (queue.length) {
    const name = queue.shift();
    const t = Date.now();
    // Svelte's package serves mount() to the browser condition only.
    const conditions = name.startsWith('svelte/') ? ['--conditions=browser'] : [];
    const { code, out } = await run(process.execPath, [...conditions, fileURLToPath(import.meta.url), '--child', name]);
    const line = out.split('\n').reverse().find((l) => l.startsWith('##RESULT '));
    const result = line ? JSON.parse(line.slice(9)) : { ok: false, detail: `exited with ${code}: ${out.trim().split('\n').pop()?.slice(0, 300)}` };
    results.set(name, { ...result, ms: Date.now() - t });
  }
}
await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker));

let failed = 0;
let waiting = 0;
let passed = 0;
for (const name of names) {
  const { ok, detail, ms } = results.get(name);
  const needs = manifest[name]?.needs ?? factNeeds(name);
  const time = `${(ms / 1000).toFixed(1)} s`;
  if (needs && !atLeast(installed, needs)) {
    if (ok) {
      failed++;
      console.log(`FAIL  ${name}: marked as needing ${needs}, but passes on ${installed}: remove the marker (${time})`);
    } else {
      waiting++;
      console.log(`WAIT  ${name}: needs ${needs}, npm has ${installed}; on ${installed}: ${detail} (${time})`);
    }
  } else if (ok) {
    passed++;
    console.log(`ok    ${name}${detail ? `: ${detail}` : ''} (${time})`);
  } else {
    failed++;
    console.log(`FAIL  ${name}: ${detail} (${time})`);
  }
}
for (const problem of problems) console.log(`FAIL  ${problem}`);
failed += problems.length;
// Nothing waits once its version is installed (atLeast() above); this guards the rule itself.
if (waiting && atLeast(installed, '3.0.0')) {
  console.log(`FAIL  ${waiting} checks skipped on ${installed}`);
  failed++;
}
console.log(
  `\n${passed} passed, ${waiting} waiting for a newer OSMD, ${failed} failed, in ${((Date.now() - started) / 1000).toFixed(1)} s`
);
process.exit(failed ? 1 : 0);
