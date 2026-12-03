/**
 * OSMD next to VexFlow, Verovio, alphaTab and abcjs, for /compare/ and the home
 * page's short table. Every cell was checked on `comparedOn` against the
 * project's own README, docs, source, license and npm metadata, at the versions
 * in `checkedVersions`. "None found" means the docs and a code search of the
 * default branch had nothing. A cell checked on another day carries its own
 * `checked` date, and the table shows it. Re-check every quarter, and within a
 * week when a maintainer tells us something is wrong.
 *
 * `short` is what the home page's table shows: language-neutral (names, IDs),
 * so the ten languages share it. The words of the full table (each row's label
 * and each cell's text) are in src/i18n/<lang>/compare.ts: `buildRows()` puts
 * them together with the marks and sources here, English by default.
 *
 * The downloads and stars row is not typed in: getPopularityRow() reads npm and
 * GitHub at build time and falls back to the numbers below when they don't answer.
 */
import { tiers } from './sponsor-tiers.ts';
import { fetchApi } from './fetch-api.ts';
import english from '../i18n/en/compare.ts';
import { formatNumber, formatUsd } from '../i18n/format.ts';
import { localeInfo, type Locale } from '../i18n/locales.ts';

/** The words of the comparison in one language (src/i18n/<lang>/compare.ts). */
export type CompareStrings = typeof english;

export type LibId ='osmd' | 'vexflow' | 'verovio' | 'alphatab' | 'abcjs';

export interface Library {
  id: LibId;
  name: string;
  url: string;
}

export interface Cell {
  text: string;
  short?: string;
  mark?: 'yes' | 'no' | 'partial';
  source?: string;
  /** The day this cell was checked, when it isn't `comparedOn`. */
  checked?: string;
}

export interface Row {
  id: string;
  label: string;
  /** Shown in the home page's short table (its label comes from src/i18n/<lang>/home.ts). */
  home?: boolean;
  cells: Record<LibId, Cell>;
}

/** A row as typed here: everything but the words. */
interface RowData {
  id: keyof CompareStrings['rows'];
  home?: boolean;
  cells: Record<LibId, Omit<Cell, 'text'>>;
}

export const comparedOn = '2026-11-21';

/**
 * "Nov 21, 2026" from "2026-11-21" in English (the site is American English), "21. Nov. 2026" in
 * German: the language's short date. The data stays ISO.
 */
export const shortDay = (iso: string, locale: Locale = 'en') =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(localeInfo[locale].numbers, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** What the cells were checked against on `comparedOn`: a record of the check, not the current releases. */
export const checkedVersionList = ['OSMD 3.0.0', 'VexFlow 5.7.0', 'Verovio 6.4.1', 'alphaTab 1.9.0', 'abcjs 6.7.3'];

/** "a, b and c" as the language writes a list (English without the serial comma, as the site writes it). */
export const listOf = (items: string[], locale: Locale = 'en') =>
  new Intl.ListFormat(locale === 'en' ? 'en-GB' : localeInfo[locale].htmlLang, { style: 'long', type: 'conjunction' }).format(items);

/** "OSMD 3.0.0, VexFlow 5.7.0, Verovio 6.4.1, alphaTab 1.9.0 and abcjs 6.7.3". */
export const checkedVersions = listOf(checkedVersionList);

/** OSMD's sources at the release they were checked in. */
const OSMD = 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/';
const VF = 'https://github.com/vexflow/vexflow/blob/main/';
const AT = 'https://github.com/CoderLine/alphaTab/blob/develop/';
/** A GitHub code search (GitHub asks visitors to sign in for it). */
const search = (repo: string, term: string) => `https://github.com/search?q=repo%3A${repo}+${term}&type=code`;

export const libraries: Library[] = [
  { id: 'osmd', name: 'OSMD', url: 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay' },
  { id: 'vexflow', name: 'VexFlow', url: 'https://github.com/vexflow/vexflow' },
  { id: 'verovio', name: 'Verovio', url: 'https://www.verovio.org/' },
  { id: 'alphatab', name: 'alphaTab', url: 'https://alphatab.net/' },
  { id: 'abcjs', name: 'abcjs', url: 'https://www.abcjs.net/' },
];

const rowData: RowData[] = [
  {
    id: 'input',
    home: true,
    cells: {
      osmd: { mark: 'yes', short: 'MusicXML, MXL', source: `${OSMD}src/Common/FileIO/Mxl.ts` },
      vexflow: {
        mark: 'no',
        source: `${VF}docs/easyscore.md`,
      },
      verovio: {
        mark: 'yes',
        short: 'MusicXML, MEI, ABC',
        source: 'https://book.verovio.org/toolkit-reference/input-formats.html',
      },
      alphatab: {
        mark: 'yes',
        short: 'MusicXML, Guitar Pro',
        source: `${AT}README.md`,
      },
      abcjs: { mark: 'no', short: 'ABC', source: 'https://docs.abcjs.net/overview/abc-notation.html' },
    },
  },
  {
    id: 'layout',
    home: true,
    cells: {
      osmd: {
        mark: 'yes',
        source: `${OSMD}src/OpenSheetMusicDisplay/OSMDOptions.ts`,
      },
      vexflow: {
        mark: 'no',
        source: `${VF}docs/sheets-and-themes.md`,
      },
      verovio: {
        mark: 'yes',
        source: 'https://book.verovio.org/toolkit-reference/toolkit-options.html',
      },
      alphatab: {
        mark: 'yes',
        source: 'https://alphatab.net/docs/features/render/responsive-resize',
      },
      abcjs: {
        mark: 'yes',
        source: 'https://docs.abcjs.net/visual/render-abc-options.html',
      },
    },
  },
  {
    id: 'playback',
    home: true,
    cells: {
      osmd: {
        mark: 'partial',
        short: 'OSMD Extended',
        source: 'https://github.com/sponsors/opensheetmusicdisplay',
      },
      vexflow: { mark: 'no', source: search('vexflow/vexflow', 'AudioContext') },
      verovio: {
        mark: 'partial',
        short: 'MIDI',
        source: 'https://book.verovio.org/interactive-notation/playing-midi.html',
      },
      alphatab: {
        mark: 'yes',
        source: `${AT}README.md`,
      },
      abcjs: {
        mark: 'yes',
        source: 'https://docs.abcjs.net/audio/synthesized-sound.html',
      },
    },
  },
  {
    id: 'braille',
    home: true,
    cells: {
      osmd: {
        mark: 'yes',
        source: `${OSMD}src/Plugins/Braille/README.md`,
      },
      vexflow: { mark: 'no', source: search('vexflow/vexflow', 'braille') },
      verovio: { mark: 'no', source: search('rism-digital/verovio', 'braille') },
      alphatab: { mark: 'no', source: search('CoderLine/alphaTab', 'braille') },
      abcjs: { mark: 'no', source: search('paulrosen/abcjs', 'braille') },
    },
  },
  {
    id: 'license',
    home: true,
    cells: {
      osmd: { short: 'BSD-3-Clause', source: `${OSMD}LICENSE` },
      vexflow: { short: 'MIT', source: `${VF}LICENSE` },
      verovio: {
        short: 'LGPL-3.0',
        source: 'https://www.npmjs.com/package/verovio',
      },
      alphatab: {
        short: 'MPL-2.0',
        source: 'https://alphatab.net/docs/attribution',
      },
      abcjs: { short: 'MIT', source: 'https://github.com/paulrosen/abcjs/blob/main/LICENSE.md' },
    },
  },
  {
    id: 'output',
    cells: {
      osmd: {
        source: `${OSMD}src/OpenSheetMusicDisplay/OSMDOptions.ts`,
      },
      vexflow: {
        source: `${VF}README.md`,
      },
      verovio: {
        source: 'https://book.verovio.org/toolkit-reference/output-formats.html',
      },
      alphatab: {
        source: 'https://alphatab.net/docs/features/render/choosing-a-backend',
      },
      abcjs: { source: 'https://docs.abcjs.net/audio/synthesized-sound.html' },
    },
  },
  {
    id: 'runtime',
    cells: {
      osmd: { source: `${OSMD}package.json` },
      vexflow: { source: `${VF}README.md` },
      verovio: {
        source: 'https://github.com/rism-digital/verovio/blob/develop/README.md',
      },
      alphatab: { source: `${AT}README.md` },
      abcjs: { source: 'https://github.com/paulrosen/abcjs' },
    },
  },
  {
    id: 'headless',
    cells: {
      osmd: {
        mark: 'yes',
        source: `${OSMD}test/Util/generateImages_browserless.mjs`,
      },
      vexflow: { mark: 'yes', source: `${VF}docs/jsdom.md` },
      verovio: {
        mark: 'yes',
        source: 'https://book.verovio.org/installing-or-building-from-sources/javascript-and-webassembly.html',
      },
      alphatab: { mark: 'yes', source: 'https://alphatab.net/docs/guides/nodejs' },
      abcjs: { source: 'https://docs.abcjs.net/overview/faq.html' },
    },
  },
  {
    id: 'tabs',
    cells: {
      osmd: { mark: 'yes', source: `${OSMD}src/MusicalScore/Graphical/VexFlow/VexFlowTabMeasure.ts` },
      vexflow: { mark: 'yes', source: `${VF}src/tabstave.ts` },
      verovio: {
        mark: 'yes',
        source: 'https://github.com/rism-digital/verovio/blob/develop/src/iomusxml.cpp',
      },
      alphatab: { mark: 'yes', source: `${AT}README.md` },
      abcjs: {
        mark: 'yes',
        source: 'https://docs.abcjs.net/visual/tablature.html',
      },
    },
  },
  {
    id: 'jianpu',
    cells: {
      osmd: { mark: 'partial', source: 'https://github.com/sponsors/opensheetmusicdisplay' },
      vexflow: { mark: 'no', source: search('vexflow/vexflow', 'jianpu') },
      verovio: { mark: 'no', source: search('rism-digital/verovio', 'jianpu') },
      alphatab: { mark: 'yes', source: 'https://github.com/CoderLine/alphaTab/releases/tag/v1.4.0' },
      abcjs: { mark: 'no', source: search('paulrosen/abcjs', 'jianpu') },
    },
  },
  {
    id: 'editing',
    cells: {
      osmd: { mark: 'no', source: `${OSMD}README.md` },
      vexflow: { mark: 'no', source: `${VF}docs/easyscore.md` },
      verovio: { mark: 'partial', source: 'https://github.com/rism-digital/verovio-editor' },
      alphatab: { mark: 'no', source: `${AT}README.md` },
      abcjs: {
        mark: 'yes',
        source: 'https://docs.abcjs.net/interactive/interactive-editor.html',
      },
    },
  },
  {
    id: 'maintainer',
    cells: {
      osmd: { source: `${OSMD}README.md#about-us` },
      vexflow: { source: `${VF}README.md` },
      verovio: { source: 'https://rism.digital/' },
      alphatab: {
        source: 'https://alphatab.net/docs/attribution',
      },
      abcjs: { source: 'https://github.com/paulrosen/abcjs/blob/main/.github/FUNDING.yml' },
    },
  },
];

/** {price_<tier id>} in a cell: that tier's price as the language prints it (src/i18n/format.ts). */
const prices = (locale: Locale) => Object.fromEntries(tiers.map((t) => [`price_${t.id}`, formatUsd(locale, t.price)]));
const fillIn = (text: string, vars: Record<string, string>) => text.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);

/** The table's rows with the words of one language (English by default). */
export function buildRows(s: CompareStrings = english, locale: Locale = 'en'): Row[] {
  const vars = prices(locale);
  return rowData.map((r) => ({
    id: r.id,
    label: s.rows[r.id].label,
    ...(r.home ? { home: true } : {}),
    cells: Object.fromEntries(
      Object.entries(r.cells).map(([lib, cell]) => [lib, { ...cell, text: fillIn(s.rows[r.id].cells[lib as LibId], vars) }])
    ) as Record<LibId, Cell>,
  }));
}

/** The rows in English: the home page's short table takes its marks and short cells from here. */
export const rows: Row[] = buildRows();

/* ---------------------------------------------------------------------------
 * npm downloads and GitHub stars, read at build time
 * ------------------------------------------------------------------------- */

export interface Downloads {
  /** npm downloads in the last week npm reports. */
  weekly: Record<LibId, number>;
  /** npm's window, e.g. "2026-11-14 to 2026-11-20". */
  window: string;
  start: string;
  end: string;
}

export interface Stars {
  stars: Record<LibId, number>;
  /** The original repository 0xfe/vexflow, which most of VexFlow's stars are on. */
  vexflowOriginal: number;
  /** The day they were read. */
  asOf: string;
}

export interface Popularity extends Downloads, Stars {}

const fallbackDownloads: Downloads = {
  weekly: { osmd: 50005, vexflow: 102519, verovio: 29216, alphatab: 28491, abcjs: 176576 },
  window: '2026-11-14 to 2026-11-20',
  start: '2026-11-14',
  end: '2026-11-20',
};

const fallbackStars: Stars = {
  stars: { osmd: 2021, vexflow: 263, verovio: 979, alphatab: 1941, abcjs: 2374 },
  vexflowOriginal: 4408,
  asOf: '2026-11-21',
};

const npmName: Record<LibId, string> = {
  osmd: 'opensheetmusicdisplay',
  vexflow: 'vexflow',
  verovio: 'verovio',
  alphatab: '@coderline/alphatab',
  abcjs: 'abcjs',
};

const repoName: Record<LibId, string> = {
  osmd: 'opensheetmusicdisplay/opensheetmusicdisplay',
  vexflow: 'vexflow/vexflow',
  verovio: 'rism-digital/verovio',
  alphatab: 'CoderLine/alphaTab',
  abcjs: 'paulrosen/abcjs',
};

const ids = Object.keys(npmName) as LibId[];
const isCount = (n: unknown) => typeof n === 'number' && Number.isSafeInteger(n) && n > 0;
const isDay = (s: unknown) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

async function json<T>(url: string): Promise<T> {
  const res = await fetchApi(url);
  return (await res.json()) as T;
}

async function readDownloads(): Promise<Downloads> {
  type Point = { downloads: number; start: string; end: string };
  const unscoped = ids.filter((id) => !npmName[id].startsWith('@'));
  const [bulk, alphatab] = await Promise.all([
    // npm's bulk query takes unscoped packages only.
    json<Record<string, Point>>(`https://api.npmjs.org/downloads/point/last-week/${unscoped.map((id) => npmName[id]).join(',')}`),
    json<Point>(`https://api.npmjs.org/downloads/point/last-week/${npmName.alphatab}`),
  ]);
  const point = (id: LibId): Point | undefined => (id === 'alphatab' ? alphatab : bulk?.[npmName[id]]);
  const weekly = Object.fromEntries(ids.map((id) => [id, point(id)?.downloads])) as Record<LibId, number>;
  const start = point('osmd')?.start;
  const end = point('osmd')?.end;
  if (
    !Object.values(weekly).every(isCount) ||
    !isDay(start) ||
    !isDay(end) ||
    ids.some((id) => point(id)?.start !== start || point(id)?.end !== end) // all five cover the same week
  ) {
    throw new Error(`unexpected answer: ${JSON.stringify({ weekly, start, end })}`);
  }
  return { weekly, window: `${start} to ${end}`, start: start as string, end: end as string };
}

async function readStars(): Promise<Stars> {
  type Repo = { stargazers_count: number };
  const [original, ...repos] = await Promise.all([
    json<Repo>('https://api.github.com/repos/0xfe/vexflow'),
    ...ids.map((id) => json<Repo>(`https://api.github.com/repos/${repoName[id]}`)),
  ]);
  const stars = Object.fromEntries(ids.map((id, i) => [id, repos[i]?.stargazers_count])) as Record<LibId, number>;
  if (![...Object.values(stars), original?.stargazers_count].every(isCount)) {
    throw new Error(`unexpected answer: ${JSON.stringify(stars)}`);
  }
  return { stars, vexflowOriginal: original.stargazers_count, asOf: new Date().toISOString().slice(0, 10) };
}

/** `read()`, or `fallback` with a warning when it fails: the build never fails on these numbers. */
async function orFallback<T>(what: string, read: () => Promise<T>, fallback: T, since: string): Promise<T> {
  try {
    return await read();
  } catch (err) {
    console.warn(`[compare] using fallback ${what} from ${since}:`, (err as Error).message);
    return fallback;
  }
}

let cached: Promise<Popularity> | undefined;

/**
 * Weekly npm downloads and GitHub stars of the five libraries, read once per build. npm and GitHub
 * fall back separately: a failure, a slow answer (5 s) or an answer that isn't a count gives that
 * part's fallback, which carries its own window or date. GitHub allows 60 unauthenticated requests
 * an hour per address, and this makes six.
 */
export function getPopularity(): Promise<Popularity> {
  return (cached ??= (async () => {
    const [downloads, stars] = await Promise.all([
      orFallback('downloads', readDownloads, fallbackDownloads, fallbackDownloads.window),
      orFallback('stars', readStars, fallbackStars, fallbackStars.asOf),
    ]);
    return { ...downloads, ...stars };
  })());
}

/** The row "npm downloads a week · GitHub stars", from getPopularity(). Dated in the table's note, not per cell. */
export async function getPopularityRow(s: CompareStrings = english, locale: Locale = 'en'): Promise<Row> {
  const p = await getPopularity();
  const n = (value: number) => formatNumber(locale, value);
  const cell = (id: LibId): Cell => ({
    text:
      id === 'vexflow'
        ? fillIn(s.downloads.vexflow, { downloads: n(p.weekly.vexflow), stars: n(p.stars.vexflow), original: n(p.vexflowOriginal) })
        : `${n(p.weekly[id])} · ${n(p.stars[id])}`,
    source: `https://api.npmjs.org/downloads/point/${p.start}:${p.end}/${npmName[id]}`,
  });
  return {
    id: 'downloads',
    label: s.downloads.label,
    cells: Object.fromEntries(ids.map((id) => [id, cell(id)])) as Record<LibId, Cell>,
  };
}

/** Every row of the full table, the build-time downloads row before the maintainers, in one language. */
export async function getAllRows(s: CompareStrings = english, locale: Locale = 'en'): Promise<Row[]> {
  const popularity = await getPopularityRow(s, locale);
  const all = buildRows(s, locale);
  const at = all.findIndex((r) => r.id === 'maintainer');
  return [...all.slice(0, at), popularity, ...all.slice(at)];
}

/** Which library fits whom, in English (each language's words: `bestFit` in src/i18n/<lang>/compare.ts). */
export const bestFit: Record<LibId, string> = english.bestFit;

/** The hosted services the page names (their words: `services` in src/i18n/<lang>/compare.ts). */
export const services: { id: keyof CompareStrings['services']; name: string; url: string }[] = [
  { id: 'flat', name: 'Flat', url: 'https://flat.io/developers' },
  { id: 'soundslice', name: 'Soundslice', url: 'https://www.soundslice.com/licensing/' },
];
