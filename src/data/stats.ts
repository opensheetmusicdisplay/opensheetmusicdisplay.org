/**
 * The numbers on the home page, fetched at build time so they never go stale:
 * every deploy (and the weekly dependency update) refreshes them. If GitHub or
 * npm don't answer within five seconds, answer with an error (GitHub's
 * unauthenticated limit is 60 requests an hour per address, which CI runners
 * share; CI sends its own token, see fetch-api.ts) or answer something that isn't a number, the build uses the fallback
 * values, which were true on their `asOf` date. The build never fails on them
 * (tests/stats.test.mjs).
 *
 * The version and its release date come from npm's package document: the
 * `latest` dist-tag and the publish time npm recorded for it.
 */
export interface Stats {
  stars: number;
  contributors: number;
  npmMonthly: number;
  /** The npm window the download count covers, e.g. "2026-09-30 to 2026-10-29". */
  npmWindow: string;
  /** The version npm's `latest` tag points to, e.g. "3.0.0". */
  latest: string;
  /** The day npm published `latest`, as YYYY-MM-DD (UTC). */
  released: string;
  asOf: string;
}

import { fetchApi } from './fetch-api.ts';

/** What was true on `asOf` (read from GitHub and npm that day); refresh them with each release. */
const fallback: Stats = {
  stars: 2021,
  contributors: 60,
  npmMonthly: 293616,
  npmWindow: '2026-10-22 to 2026-11-20',
  latest: '3.0.0',
  released: '2026-11-21',
  asOf: '2026-11-21',
};

const REPO = 'https://api.github.com/repos/opensheetmusicdisplay/opensheetmusicdisplay';
const PACKAGE = 'https://registry.npmjs.org/opensheetmusicdisplay';

async function json<T>(url: string): Promise<{ data: T; res: Response }> {
  const res = await fetchApi(url);
  return { data: (await res.json()) as T, res };
}

let cached: Promise<Stats> | undefined;

export function getStats(): Promise<Stats> {
  return (cached ??= (async () => {
    try {
      const [repo, npm, pkg, contributors] = await Promise.all([
        json<{ stargazers_count: number }>(REPO),
        json<{ downloads: number; start: string; end: string }>('https://api.npmjs.org/downloads/point/last-month/opensheetmusicdisplay'),
        // The whole package document (about 700 KB): the only place npm keeps publish times.
        json<{ 'dist-tags'?: { latest?: string }; time?: Record<string, string> }>(PACKAGE),
        // One contributor per page: the "last" page number in the Link header is the count.
        json<unknown[]>(`${REPO}/contributors?per_page=1&anon=0`),
      ]);
      const last = contributors.res.headers.get('link')?.match(/page=(\d+)>; rel="last"/)?.[1];
      const latest = pkg.data?.['dist-tags']?.latest;
      const published = latest ? pkg.data?.time?.[latest] : undefined;
      const stats: Stats = {
        stars: repo.data?.stargazers_count,
        contributors: last ? Number(last) : fallback.contributors,
        npmMonthly: npm.data?.downloads,
        npmWindow: `${npm.data?.start} to ${npm.data?.end}`,
        latest: latest as string,
        released: typeof published === 'string' ? published.slice(0, 10) : '',
        asOf: new Date().toISOString().slice(0, 10),
      };
      const count = (n: unknown) => typeof n === 'number' && Number.isSafeInteger(n) && n > 0;
      const day = /^\d{4}-\d{2}-\d{2}$/;
      if (
        ![stats.stars, stats.contributors, stats.npmMonthly].every(count) ||
        !day.test(npm.data?.start) ||
        !day.test(npm.data?.end) ||
        typeof stats.latest !== 'string' ||
        !/^\d+\.\d+\.\d+/.test(stats.latest) ||
        !day.test(stats.released) ||
        Number.isNaN(Date.parse(stats.released))
      ) {
        throw new Error(`unexpected answer: ${JSON.stringify(stats)}`);
      }
      return stats;
    } catch (err) {
      console.warn(`[stats] using fallback numbers from ${fallback.asOf}:`, (err as Error).message);
      return fallback;
    }
  })());
}
