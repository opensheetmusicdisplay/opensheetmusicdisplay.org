/**
 * GET /demos/<page>/samples/<file>, and /<lang>/demos/<page>/samples/<file> where the language
 * (not English, which has no prefix) has that demo page (src/i18n/available.gen.ts): the sample scores of the three demos that run
 * in the page (src/components/demos/InPageDemo.astro).
 *
 * Each demo build's script fetches its samples from `samples/`, relative to the document. In its
 * own folder that is the build's samples folder; on /demos/sponsors-ts-demo/ it is
 * /demos/sponsors-ts-demo/samples/, which holds nothing. This route answers those addresses with
 * the build's own file, read from the asset layer: no copy, no redirect, the hosted builds stay
 * as they are. Links that open a sample by `openUrl=samples/…&endUrl` work on the page as they
 * do on the build's own address.
 *
 * Only GET and HEAD, only the three pages, and only below samples/: anything else under
 * /demos/ goes on as before. A path with an empty segment, `..` or a backslash is no file of a
 * build and gets a 404, so nothing outside the samples folder can be asked for through here.
 */
import type { Env, Route } from '../env';
import { defaultLocale, hasPage, isLocale } from '../../src/i18n/locales';

const BASE = '/wp-content/uploads/sites/2';
/** The page's folder under /demos/ and the build it runs. */
export const DEMO_BUILDS: Record<string, string> = {
  'sponsors-ts-demo': 'ts-gh-sponsors-demo',
  'jianpu-demo': 'ts-jianpu-demo',
  braille: 'osmd-braille-demo',
};
const PATTERN = /^(?:\/([a-z]{2}))?\/demos\/(sponsors-ts-demo|jianpu-demo|braille)\/samples\/(.+)$/;

/**
 * The page and the file asked for, or null: a language prefix only where that language has the
 * page, and never the default language's (English pages have no /en/ address).
 */
function parse(pathname: string): [page: string, rest: string] | null {
  const m = PATTERN.exec(pathname);
  if (!m) return null;
  const [, lang, page, rest] = m;
  if (lang && (lang === defaultLocale || !(isLocale(lang) && hasPage(`/demos/${page}/`, lang)))) return null;
  return [page, rest];
}

export const demoSamplesRoute: Route = {
  match: (url, request) => (request.method === 'GET' || request.method === 'HEAD') && parse(url.pathname) !== null,
  handle: async (request: Request, env: Env) => {
    const url = new URL(request.url);
    const [page, rest] = parse(url.pathname)!;
    if (!rest.split('/').every(isFileName)) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    const target = new URL(`${BASE}/${DEMO_BUILDS[page]}/samples/${rest}`, url);
    return env.ASSETS.fetch(new Request(target.href, { method: request.method, headers: request.headers }));
  },
};

/** One segment of a file path: not empty, not `.` or `..`, no slash or backslash once decoded. */
function isFileName(segment: string): boolean {
  let name: string;
  try {
    name = decodeURIComponent(segment);
  } catch {
    return false;
  }
  return name !== '' && name !== '.' && name !== '..' && !/[/\\]/.test(name);
}
