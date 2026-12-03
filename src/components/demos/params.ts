/**
 * The URL parameters today's demo builds read, as in the demo builds' source in the sponsors'
 * repository and checked against the live builds' demo.min.js on 2026-11-21: the sponsors and
 * Jianpu builds read all 24, the Braille build the first 22. What each one does is in
 * src/i18n/<lang>/demo.ts (`params.list`); the names stay as the builds read them.
 */
export const params = [
  'openUrl',
  'zoom',
  'darkMode',
  'compactMode',
  'backendType',
  'pageFormat',
  'pageWidth',
  'pageHeight',
  'pageBackgroundColor',
  'singleHorizontalStaffline',
  'horizontalScrolling',
  'measureRangeStart',
  'measureRangeEnd',
  'embedded',
  'showControls',
  'showZoomControl',
  'showPageFormatControl',
  'showExportPdfControl',
  'showHeader',
  'showVersionHeader',
  'overflow',
  'debugControls',
  'braille',
  'dynamics',
] as const;

export type DemoParam = (typeof params)[number];

/** The Braille build reads the first 22. */
export const brailleParams = params.filter((p) => p !== 'braille' && p !== 'dynamics');

/**
 * The three demo pages that run a build in the page: everything about them but their words
 * (src/i18n/<lang>/demo-<id>.ts). `file` is that strings file; `path` the page's English address.
 */
export const demoPages = {
  sponsors: {
    path: '/demos/sponsors-ts-demo/',
    file: 'demo-sponsors',
    extended: true,
    build: '/wp-content/uploads/sites/2/ts-gh-sponsors-demo/',
    defaults: 'showHeader=0',
    openDefaults: 'dynamics=1',
    params,
  },
  jianpu: {
    path: '/demos/jianpu-demo/',
    file: 'demo-jianpu',
    extended: true,
    build: '/wp-content/uploads/sites/2/ts-jianpu-demo/',
    defaults: 'showHeader=0',
    openDefaults: 'dynamics=1',
    params,
  },
  braille: {
    path: '/demos/braille/',
    file: 'demo-braille',
    extended: false,
    build: '/wp-content/uploads/sites/2/osmd-braille-demo/',
    defaults: 'showHeader=0',
    openDefaults: '',
    params: brailleParams,
  },
} as const;

export type DemoId = keyof typeof demoPages;
