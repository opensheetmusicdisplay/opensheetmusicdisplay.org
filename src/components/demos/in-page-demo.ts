/**
 * The glue between a demo build's script and the page (InPageDemo.astro). The build's script is
 * not changed: everything here works on what it does to the document.
 *
 * - Loads the script (the Braille build: OSMD first, then the demo) from the build's folder when
 *   the demo is near the screen. The script starts on window `load`; when that is long past, the
 *   listener it adds for it runs at once instead.
 * - The script appends the score (#osmdCanvasDiv) and the braille (#brailleContainer) to <body>
 *   and inserts the playback panel at its end: they go into the demo's score and playback boxes.
 * - The page title stays the page's (the script renames the document).
 * - <body> stays opaque (CSS); while the script has it dimmed, the demo is aria-busy.
 * - Left and right arrows move the cursor (the script listens on window) only while the focus is
 *   in the score; elsewhere they do what they always do on the page.
 * - Light and dark: the score follows the site's theme with the script's own dark mode button,
 *   unless the address asks for a mode with darkMode=…; the button stays for the visitor.
 * - showHeader: the page's default (data-defaults), unless the address names it. Other parameters
 *   are the build's own business: the script reads them from location.search, and the page
 *   can't give it defaults without changing the address. So dynamics=1 shows the playback
 *   dynamics settings here as on the build's address, and without it they stay hidden.
 * - The words this file writes (labels, the status line) come from the page's language: the
 *   section's data-strings, `client` of src/i18n/<lang>/demo.ts.
 */
import { onSchemeChange } from '@phonicscore/astro-kit/lib/score-scheme.js';

/** What this file writes, in the page's language (`client` in src/i18n/<lang>/demo.ts). */
interface Strings {
  score: string;
  braille: string;
  volume: string;
  play: string;
  pause: string;
  mute: string;
  muteButton: string;
  colour: string;
  layers: string;
  unfinished: string;
  failed: string;
}

type Osmd = { Sheet?: unknown; EngravingRules?: { DarkModeEnabled?: boolean } };
const osmd = () => (window as unknown as { osmd?: Osmd }).osmd;

/** The value of a parameter in the address as the build reads it (its last value), or null. */
function param(search: string, name: string): string | null {
  let value: string | null = null;
  for (const part of search.replace(/^\?/, '').split('&')) {
    const [key, ...rest] = part.split('=');
    if (key === name) value = rest.join('=');
  }
  return value;
}

/** Calls the window `load` listeners the scripts add while they run, if `load` is over already. */
function loadScripts(urls: string[]): Promise<void> {
  const add = window.addEventListener;
  window.addEventListener = function (this: Window, type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) {
    if (type === 'load' && document.readyState === 'complete') {
      const fn = typeof listener === 'function' ? listener : () => listener.handleEvent(new Event('load'));
      setTimeout(() => fn.call(window, new Event('load')), 0);
      return;
    }
    return add.call(this, type, listener, options);
  } as typeof window.addEventListener;
  const loaded = urls.map(
    (src) =>
      new Promise<void>((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = false; // in order
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(`could not load ${src}`));
        document.head.appendChild(s);
      }),
  );
  return Promise.all(loaded)
    .then(() => undefined)
    .finally(() => {
      window.addEventListener = add;
    });
}

/** Sends what the script appends to <body> into the demo instead. */
function adopt(root: HTMLElement, t: Strings) {
  const scoreHost = root.querySelector<HTMLElement>('[data-score-host]')!;
  const playbackHost = root.querySelector<HTMLElement>('[data-playback-host]');
  const annotationsHost = root.querySelector<HTMLElement>('[data-annotations-host]');
  const body = document.body;
  const append = body.appendChild;
  body.appendChild = function <T extends Node>(this: HTMLElement, node: T): T {
    if (node instanceof HTMLElement && node.id === 'osmdCanvasDiv') {
      node.tabIndex = 0;
      node.setAttribute('role', 'region');
      node.setAttribute('aria-label', t.score);
      return scoreHost.appendChild(node);
    }
    if (node instanceof HTMLElement && node.id === 'brailleContainer') {
      node.setAttribute('role', 'region');
      node.setAttribute('aria-label', t.braille);
      return scoreHost.appendChild(node);
    }
    return append.call(this, node) as T;
  };
  // The playback panel and the annotations menu: the script inserts them at the end of <body>
  // and reads them back as body.lastChild at once, so they go there first and move into the demo
  // right after. The annotations' text and symbol inputs stay in <body>: they are placed on the
  // score with page coordinates.
  const insert = body.insertAdjacentHTML;
  body.insertAdjacentHTML = function (this: HTMLElement, position: InsertPosition, html: string) {
    insert.call(this, position, html);
    const host = /control-panel|playback-buttons/.test(html) ? playbackHost : /annotation-menu|preview-container/.test(html) ? annotationsHost : null;
    if (host && position === 'beforeend') {
      const node = this.lastElementChild;
      if (node) queueMicrotask(() => host.appendChild(node));
    }
  };
}

/**
 * The sounds: the script loads its instruments from GitHub Pages (gleitz.github.io for the
 * MusyngKite instruments, paulrosen.github.io for the percussion). The files this site mirrors
 * (public/soundfonts/: the piano, the woodblock and the percussion, the ones the home page's demo
 * plays) come from here instead; any other instrument still comes from GitHub Pages.
 */
const MIRRORED = new Map<string, string>([
  ['https://gleitz.github.io/midi-js-soundfonts/MusyngKite/acoustic_grand_piano-mp3.js', '/soundfonts/MusyngKite/acoustic_grand_piano-mp3.js'],
  ['https://gleitz.github.io/midi-js-soundfonts/MusyngKite/woodblock-mp3.js', '/soundfonts/MusyngKite/woodblock-mp3.js'],
  ['https://paulrosen.github.io/midi-js-soundfonts/FluidR3_GM/percussion-mp3.js', '/soundfonts/FluidR3_GM/percussion-mp3.js'],
]);
function useMirroredSounds() {
  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, method: string, url: string | URL, ...rest: unknown[]) {
    const mirrored = MIRRORED.get(typeof url === 'string' ? url : url instanceof URL ? url.href : '');
    return (open as (...a: unknown[]) => void).call(this, method, mirrored ?? url, ...rest);
  } as typeof XMLHttpRequest.prototype.open;
}

/**
 * What the script generates, made right for keyboards and screen readers, as it appears and
 * changes: icon ligatures (the icon font is not loaded) move into data-icon for the CSS masks;
 * labels the template gets wrong; the Play button's name follows its state; each Mute button is
 * named with its instrument; the panel's title takes the heading level of the page around it;
 * clickable list items (the annotations' colour swatches and layers) become buttons that Enter
 * and Space work.
 */
function fixGenerated(host: HTMLElement, t: Strings) {
  const set = (el: Element, name: string, value: string) => el.getAttribute(name) !== value && el.setAttribute(name, value);
  const fix = () => {
    // As text, the name would be read out ("skip_previous") and contradict the button's label.
    for (const el of host.querySelectorAll<HTMLElement>('.material-icons')) {
      if (el.querySelector('svg')) continue;
      const name = (el.textContent || '').trim();
      if (!name) continue;
      el.dataset.icon = name;
      el.textContent = '';
    }
    // The volume tab is named "Add Symbol" in the build's template.
    for (const tab of host.querySelectorAll('.playback-tabs .mdc-tab.add-symbol-mode')) set(tab, 'aria-label', t.volume);
    // A tab with tabindex="1" in the template would come first in the page's whole Tab order: the
    // tab bar's own roving focus (0 on the selected tab, -1 on the others) is what it means.
    for (const el of host.querySelectorAll<HTMLElement>('[tabindex]')) {
      if (el.tabIndex > 0) el.tabIndex = el.getAttribute('aria-selected') === 'true' ? 0 : -1;
    }
    for (const el of host.querySelectorAll('.playpause-button')) set(el, 'aria-label', el.classList.contains('playing') ? t.pause : t.play);
    for (const el of host.querySelectorAll('.volume-toolbar .mute-button')) {
      const name = el.parentElement?.querySelector('label')?.textContent?.trim();
      if (name) set(el, 'aria-label', t.mute.replace('{name}', name));
      // The button's visible word, which its name must contain (WCAG 2.5.3, Label in Name).
      const word = el.querySelector('.mdc-button__label');
      if (word && word.textContent !== t.muteButton) word.textContent = t.muteButton;
    }
    // An <h4> after the page's <h1>: the page's sections are <h2>.
    for (const el of host.querySelectorAll('h4.playback-title')) set(el, 'aria-level', '2');
    for (const el of host.querySelectorAll<HTMLElement>('[aria-pressed]:not(button):not([role])')) {
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
      // a list of buttons is a group of them (a list may hold only list items)
      const list = el.parentElement;
      if (list && /^(UL|OL)$/.test(list.tagName) && !list.hasAttribute('role')) {
        list.setAttribute('role', 'group');
        if (list.classList.contains('color-swatch-list')) list.setAttribute('aria-label', t.colour);
        if (list.closest('.layer-list-container')) list.setAttribute('aria-label', t.layers);
      }
      el.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        el.click();
      });
    }
  };
  new MutationObserver(fix).observe(host, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'aria-label'] });
  fix();
}

/**
 * The playback panel's open state on the Playback button, and its close button: the script closes
 * the panel on mouse-up or touch-end only, so Enter and Space take the same path; after closing,
 * the focus goes back to the Playback button.
 */
function wirePanel(root: HTMLElement, host: HTMLElement) {
  const toggle = root.querySelector<HTMLButtonElement>('#playback-settings-button');
  if (!toggle) return;
  const sync = () => {
    const open = !!host.querySelector('.control-panel:not(.hide)');
    if (toggle.getAttribute('aria-expanded') !== String(open)) toggle.setAttribute('aria-expanded', String(open));
  };
  new MutationObserver(sync).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();
  const back = () => setTimeout(() => !host.querySelector('.control-panel:not(.hide)') && toggle.focus(), 0);
  host.addEventListener('click', (e) => {
    const close = (e.target as Element | null)?.closest<HTMLElement & { onmouseup: unknown; ontouchend: unknown }>('.close-playback');
    if (!close || e.detail !== 0) return; // a mouse or touch has closed it already
    const handler = (close.onmouseup || close.ontouchend) as ((ev: Event) => void) | null;
    handler?.call(close, new MouseEvent('mouseup'));
    back();
  });
  for (const type of ['mouseup', 'touchend']) {
    host.addEventListener(type, (e) => (e.target as Element | null)?.closest('.close-playback') && back());
  }
}

export function start(root: HTMLElement) {
  const build = root.dataset.build!;
  const scripts = (root.dataset.scripts || 'demo.min.js').split(',').map((f) => build + f);
  const status = root.querySelector<HTMLElement>('[data-demo-status]')!;
  const t = JSON.parse(root.dataset.strings || '{}') as Strings;
  const search = location.search;

  // "Open full screen": the build with the link's own defaults, then the page's query string as
  // it is (raw: the build reads openUrl as the text between openUrl= and &endUrl).
  const q = search.slice(1);
  if (q) {
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-demo-open]')) {
      const own = a.getAttribute('data-demo-open');
      a.href = `${build}?${own ? `${own}&` : ''}${q}`;
    }
  }

  // Page defaults the address can override.
  const defaults = root.dataset.defaults || '';
  const header = root.querySelector<HTMLElement>('#header');
  const headerParam = param(search, 'showHeader');
  if (header && (headerParam === null ? param(defaults, 'showHeader') === '0' : headerParam === '0')) header.dataset.off = '';

  // On a phone the settings start folded; from a laptop up the main ones start open.
  const wide = matchMedia('(min-width: 64rem)').matches;
  for (const d of root.querySelectorAll<HTMLDetailsElement>('details[data-open-desktop]')) d.open = wide;

  // The page title is the page's.
  const title = document.title;
  const titleEl = document.querySelector('title');
  if (titleEl) new MutationObserver(() => document.title !== title && (document.title = title)).observe(titleEl, { childList: true, characterData: true, subtree: true });

  // The error line (a file that fails to load) replaces the loading message.
  const errorLine = root.querySelector<HTMLElement>('#error-tr');
  const failed = () => !!errorLine && errorLine.style.display !== 'none';
  if (errorLine) new MutationObserver(() => failed() && (status.textContent = '')).observe(errorLine, { attributes: true, attributeFilter: ['style'] });

  // Busy: the script sets <body> to opacity 0.3 while it works, and back to 1.
  new MutationObserver(() => {
    const busy = document.body.style.opacity === '0.3';
    if (busy) root.setAttribute('aria-busy', 'true');
    else root.removeAttribute('aria-busy');
  }).observe(document.body, { attributes: true, attributeFilter: ['style'] });

  // Arrow keys: only from the score. The script listens on window (cursor) and on document
  // (left arrow: back to the start of playback); this listener, on document and added before
  // the script's, keeps arrow keys pressed elsewhere from reaching either. Controls that use
  // the arrows themselves (selects, sliders, number fields) have done so by then.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const score = document.getElementById('osmdCanvasDiv');
    if (!score || !score.contains(document.activeElement)) e.stopImmediatePropagation();
  });

  // Light and dark.
  const darkBtn = root.querySelector<HTMLButtonElement>('#dark-mode-btn');
  const followTheme = param(search, 'darkMode') === null;
  const siteDark = () => document.documentElement.dataset.theme === 'dark';
  const scoreDark = () => !!osmd()?.EngravingRules?.DarkModeEnabled;
  const reflect = () => {
    const dark = scoreDark();
    darkBtn?.setAttribute('aria-pressed', String(dark));
    if (dark) root.dataset.scoreDark = '';
    else delete root.dataset.scoreDark;
  };
  // after the script's own click handler
  let pressed = false;
  darkBtn?.addEventListener('click', () => {
    pressed = true;
    setTimeout(reflect, 0);
  });
  const match = () => {
    if (!darkBtn || !osmd()?.Sheet) return;
    if (scoreDark() !== siteDark()) darkBtn.click();
  };
  onSchemeChange(match);

  let started = false;
  const go = () => {
    if (started) return;
    started = true;
    adopt(root, t);
    useMirroredSounds();
    for (const host of root.querySelectorAll<HTMLElement>('[data-playback-host], [data-annotations-host]')) fixGenerated(host, t);
    const playbackHost = root.querySelector<HTMLElement>('[data-playback-host]');
    if (playbackHost) wirePanel(root, playbackHost);
    loadScripts(scripts)
      .then(() => {
        // The first score: match the site's mode once it is drawn.
        const ready = () => !!osmd()?.Sheet && !!root.querySelector('#osmdCanvasDiv svg, #osmdCanvasDiv canvas') && document.body.style.opacity !== '0.3';
        const wait = (tries = 0) => {
          if (ready()) {
            status.textContent = '';
            reflect();
            // the first score takes the site's mode, unless the visitor was quicker with the button
            if (followTheme && !pressed) match();
            return;
          }
          // a failed file shows the error line instead; a sample picked after it still gets the site's mode
          if (tries < 1200) setTimeout(() => wait(tries + 1), 100);
          else if (!failed()) status.textContent = t.unfinished;
        };
        wait();
      })
      .catch(() => {
        status.textContent = t.failed;
      });
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        go();
      }
    }, { rootMargin: '200px' });
    io.observe(root);
  } else go();
}
