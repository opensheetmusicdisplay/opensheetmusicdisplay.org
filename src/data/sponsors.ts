/**
 * The sponsor wall and the sponsor count, from GitHub Sponsors at build time.
 *
 * What the tiers promise, and what this keeps: a linked logo for a sponsor from $99 a month
 * ("Music Developer"), a large one from $499 ("Business / Agency"). Only recurring sponsorships
 * (a one-time payment buys no logo) and never a private one. Two guards for privacy: the list
 * asks GitHub with `includePrivate: false`, and every sponsorship must also say
 * `privacyLevel: PUBLIC` to reach the wall. GitHub hides `privacyLevel` from a token without the
 * `read:user` scope; it then answers with an error instead of data, and the build falls back to
 * the snapshot. We decided against building the wall on `includePrivate: false` alone in that
 * case: a private sponsor's logo on a public website can't be taken back, a stale wall can.
 *
 * The names: every active sponsorship that is public on GitHub, at any tier, one-time ones
 * included, as a plain list below the wall, each linked to the sponsor's GitHub profile. The tiers
 * from $14 promise "your name on our webpages"; a public sponsorship is the sponsor's own choice to
 * be shown, and GitHub's sponsors page shows the same names to everyone. Only the login, the
 * display name and the profile link are kept; a private sponsorship is skipped before anything of
 * it is read, as for the wall.
 *
 * A public sponsor who asks us to leave them off the page goes into sponsors-hidden.json, a list of
 * GitHub logins (case doesn't matter): neither their name nor their logo is shown, from GitHub's
 * answer or from the snapshot, and the refresh script leaves them out of the snapshot. They still
 * count. A list that holds anything but valid logins fails the build, with the entry named.
 *
 * The count is GitHub's "Current sponsors" on github.com/sponsors/opensheetmusicdisplay: every
 * active sponsorship, private and one-time ones included (37 on both on 2026-11-21). It's a
 * number GitHub shows to everyone; no private sponsor is named by it.
 *
 * The logos are the sponsors' GitHub avatars, fetched at build time and served from this site
 * (src/pages/sponsor/logos/[file].ts reads the same answer as the page), so a visitor's browser
 * never asks another host. A logo that can't be fetched, is too large or isn't the image its
 * type says leaves that one sponsor off the wall, with a line in the build log.
 *
 * With GITHUB_SPONSORS_TOKEN set (a classic token of an organization owner with the read:org and
 * read:user scopes; the build only sends it to api.github.com and never logs it), the build asks
 * GitHub. Without it, or when GitHub's answer
 * fails, is slow (5 s), has more pages than we read, or looks odd, the build uses the committed
 * snapshot (sponsors-snapshot.json) and says so in its log; it never fails the build
 * (tests/sponsors.test.mjs). The snapshot holds only what the page shows, which is what a public
 * sponsor shows on GitHub anyway: for the wall login, name, link, logo size class, the avatar; for
 * the names login, name and profile link.
 *
 * Refresh the snapshot with `npm run sponsors:snapshot` (gh signed in as an organization owner,
 * with the read:org and read:user scopes):
 *   gh api graphql -f query="$(node src/data/sponsors-refresh.mjs --query)" | node src/data/sponsors-refresh.mjs
 */
import snapshotFile from './sponsors-snapshot.json' with { type: 'json' };
import hiddenFile from './sponsors-hidden.json' with { type: 'json' };

export const ORG = 'opensheetmusicdisplay';
/** Monthly US dollars from which a sponsor's logo is on the wall, and from which it is large. */
export const LOGO_FROM = 99;
export const LARGE_FROM = 499;
/** The largest logo file we take. */
export const LOGO_MAX_BYTES = 1_000_000;

/** Waits and limits; tests shorten the timeout. */
export const limits = { timeoutMs: 5000, maxPages: 10 };

export interface SponsorLogo {
  /** File name under /sponsor/logos/, e.g. "acme.png". */
  file: string;
  type: 'image/png' | 'image/jpeg' | 'image/gif' | 'image/webp';
  /** The image, base64. */
  data: string;
}

export interface WallSponsor {
  login: string;
  name: string;
  /** Where the logo links: the sponsor's website from their GitHub profile, else the profile. */
  url: string;
  size: 'large' | 'logo';
  logo: SponsorLogo;
}

/** A public sponsor in the list of names: what GitHub's own sponsors page shows of them. */
export interface NamedSponsor {
  login: string;
  /** The display name on their GitHub profile, else the login. */
  name: string;
  /** Their GitHub profile, https://github.com/<login>. */
  url: string;
}

export interface Sponsors {
  /** Current sponsors as GitHub counts them. */
  count: number;
  /** Large logos first, then alphabetically: the order says nothing about amounts within a size. */
  wall: WallSponsor[];
  /** Every public sponsor, any tier, alphabetically: the order says nothing about amounts. */
  names: NamedSponsor[];
  /** The day the numbers were read. */
  asOf: string;
  source: 'github' | 'snapshot';
}

/** One query: the count (private included) and the public sponsorships (one page of 100). */
export const SPONSORS_QUERY = `query($after: String) {
  organization(login: "${ORG}") {
    current: sponsorshipsAsMaintainer(first: 1, activeOnly: true, includePrivate: true) { totalCount }
    public: sponsorshipsAsMaintainer(first: 100, after: $after, activeOnly: true, includePrivate: false) {
      pageInfo { hasNextPage endCursor }
      nodes {
        privacyLevel
        tier { monthlyPriceInDollars isOneTime }
        sponsorEntity {
          __typename
          ... on User { login name url websiteUrl avatarUrl(size: 256) }
          ... on Organization { login name url websiteUrl avatarUrl(size: 256) }
        }
      }
    }
  }
}`;

/** A wall entry before its logo is fetched. */
export type WallEntry = Omit<WallSponsor, 'logo'> & { avatarUrl: string };

interface Page {
  count: number;
  entries: WallEntry[];
  names: NamedSponsor[];
  next: string | null;
}

const LOGIN = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;

/** The logins to leave off the page (sponsors-hidden.json); tests set their own. */
export const hiding: { logins: unknown } = { logins: hiddenFile };

/** The hidden logins, lower case. Throws, naming the entry, on anything but a list of valid logins. */
export function readHidden(list: unknown = hiding.logins): Set<string> {
  if (!Array.isArray(list)) throw new Error('sponsors-hidden.json: not a list of GitHub logins');
  for (const login of list) {
    if (typeof login !== 'string' || !LOGIN.test(login)) {
      throw new Error(`sponsors-hidden.json: ${JSON.stringify(login)} is not a GitHub login`);
    }
  }
  return new Set(list.map((login: string) => login.toLowerCase()));
}
const AVATAR_HOST = 'avatars.githubusercontent.com';

/** An http(s) address, or null. GitHub keeps websiteUrl as typed, sometimes without a scheme. */
function webAddress(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  const raw = value.trim();
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

const isObject = (v: unknown): v is Record<string, any> => typeof v === 'object' && v !== null;

/**
 * Reads one page of GitHub's answer to SPONSORS_QUERY. Throws on anything odd, so the caller
 * falls back to the snapshot instead of building a wrong wall.
 */
export function readSponsorsPage(answer: unknown, hidden: Set<string> = readHidden()): Page {
  if (!isObject(answer)) throw new Error('the answer is no object');
  if (Array.isArray(answer.errors) && answer.errors.length) {
    throw new Error(`GitHub: ${answer.errors.map((e: any) => e?.type ?? e?.message ?? 'error').join(', ')}`);
  }
  const org = answer.data?.organization;
  const count = org?.current?.totalCount;
  const list = org?.public;
  if (!Number.isSafeInteger(count) || count < 0) throw new Error(`no sponsor count: ${JSON.stringify(count)}`);
  if (!isObject(list) || !Array.isArray(list.nodes) || !isObject(list.pageInfo)) throw new Error('no sponsorship list');
  const entries: WallEntry[] = [];
  const names: NamedSponsor[] = [];
  for (const node of list.nodes) {
    // Privacy first, before anything else is read: a private sponsorship is skipped, and one
    // whose privacy we can't read stops the live wall.
    if (node?.privacyLevel === 'PRIVATE') continue;
    if (node?.privacyLevel !== 'PUBLIC') throw new Error('a sponsorship without a readable privacy level');
    const price = node.tier?.monthlyPriceInDollars;
    if (!Number.isFinite(price)) throw new Error('a sponsorship without a tier price');
    const who = node.sponsorEntity;
    if (!isObject(who)) continue; // a deleted account
    if (typeof who.login !== 'string' || !LOGIN.test(who.login)) throw new Error('a sponsor without a valid login');
    if (hidden.has(who.login.toLowerCase())) continue; // asked to be left off the page
    const profile = `https://github.com/${who.login}`;
    const name = typeof who.name === 'string' && who.name.trim() ? who.name.trim() : who.login;
    names.push({ login: who.login, name, url: profile });
    if (node.tier.isOneTime !== false) continue; // a logo for recurring sponsorships only
    if (price < LOGO_FROM) continue;
    const avatarUrl = typeof who.avatarUrl === 'string' ? who.avatarUrl : '';
    let avatarHost = '';
    try {
      avatarHost = new URL(avatarUrl).hostname;
    } catch {}
    if (avatarHost !== AVATAR_HOST) throw new Error(`an avatar off ${AVATAR_HOST}`);
    entries.push({
      login: who.login,
      name,
      url: webAddress(who.websiteUrl) ?? profile,
      size: price >= LARGE_FROM ? 'large' : 'logo',
      avatarUrl,
    });
  }
  const next = list.pageInfo.hasNextPage === true && typeof list.pageInfo.endCursor === 'string' ? list.pageInfo.endCursor : null;
  if (list.pageInfo.hasNextPage === true && !next) throw new Error('another page without a cursor');
  return { count, entries, names, next };
}

/**
 * By name, then by login, each sponsor once (two sponsorships of one account, across pages, are
 * one name): the same answer gives the same list.
 */
export function sortNames(names: NamedSponsor[]): NamedSponsor[] {
  const once = new Map<string, NamedSponsor>();
  for (const n of names) if (!once.has(n.login.toLowerCase())) once.set(n.login.toLowerCase(), n);
  return [...once.values()].sort(
    (a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }) || a.login.localeCompare(b.login, 'en'),
  );
}

/** Large first, then by name. */
export function sortWall<T extends { size: string; name: string }>(wall: T[]): T[] {
  return [...wall].sort((a, b) => Number(b.size === 'large') - Number(a.size === 'large') || a.name.localeCompare(b.name, 'en'));
}

const EXT: Record<SponsorLogo['type'], string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp' };

/** The image type its first bytes say, or null. */
function sniff(b: Uint8Array): SponsorLogo['type'] | null {
  const starts = (...bytes: number[]) => bytes.every((v, i) => b[i] === v);
  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return 'image/png';
  if (starts(0xff, 0xd8, 0xff)) return 'image/jpeg';
  if (starts(0x47, 0x49, 0x46, 0x38)) return 'image/gif';
  if (starts(0x52, 0x49, 0x46, 0x46) && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return 'image/webp';
  return null;
}

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

/** Fetches a sponsor's avatar (a public address, no token). Throws unless it is a small image of the type it says. */
export async function fetchLogo(entry: WallEntry): Promise<SponsorLogo> {
  const res = await fetch(entry.avatarUrl, {
    signal: AbortSignal.timeout(limits.timeoutMs),
    headers: { 'User-Agent': 'opensheetmusicdisplay.org build' },
  });
  if (!res.ok) throw new Error(`avatar of ${entry.login}: ${res.status}`);
  const type = (res.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (!(type in EXT)) throw new Error(`avatar of ${entry.login}: ${type || 'no content type'}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  if (!bytes.length || bytes.length > LOGO_MAX_BYTES) throw new Error(`avatar of ${entry.login}: ${bytes.length} bytes`);
  if (sniff(bytes) !== type) throw new Error(`avatar of ${entry.login}: not the ${type} it says`);
  const t = type as SponsorLogo['type'];
  return { file: `${entry.login.toLowerCase()}.${EXT[t]}`, type: t, data: toBase64(bytes) };
}

/** The logos for the entries; a sponsor whose logo fails is left off, with a warning. */
export async function withLogos(entries: WallEntry[]): Promise<WallSponsor[]> {
  const results = await Promise.allSettled(entries.map((entry) => fetchLogo(entry)));
  const wall: WallSponsor[] = [];
  results.forEach((result, i) => {
    const { avatarUrl, ...entry } = entries[i];
    if (result.status === 'fulfilled') wall.push({ ...entry, logo: result.value });
    else console.warn(`[sponsors] left off the wall, no logo: ${(result.reason as Error)?.message ?? result.reason}`);
  });
  return sortWall(wall);
}

/** Asks GitHub with the token: every page of public sponsorships, then the logos. */
export async function fetchSponsors(token: string): Promise<Omit<Sponsors, 'source'>> {
  let after: string | null = null;
  let count = 0;
  const entries: WallEntry[] = [];
  const names: NamedSponsor[] = [];
  for (let page = 0; page < limits.maxPages; page++) {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      signal: AbortSignal.timeout(limits.timeoutMs),
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'opensheetmusicdisplay.org build' },
      body: JSON.stringify({ query: SPONSORS_QUERY, variables: { after } }),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const read = readSponsorsPage(await res.json());
    count = read.count;
    entries.push(...read.entries);
    names.push(...read.names);
    if (!(after = read.next)) break;
  }
  if (after) throw new Error(`more than ${limits.maxPages} pages of sponsorships`);
  if (entries.length > count) throw new Error(`${entries.length} logos but ${count} sponsors`);
  const sorted = sortNames(names);
  if (sorted.length > count) throw new Error(`${sorted.length} names but ${count} sponsors`);
  return { count, wall: await withLogos(entries), names: sorted, asOf: new Date().toISOString().slice(0, 10) };
}

const SNAPSHOT_KEYS = ['login', 'logo', 'name', 'size', 'url'];
const NAME_KEYS = ['login', 'name', 'url'];
const LOGO_KEYS = ['data', 'file', 'type'];
const sameKeys = (o: Record<string, unknown>, keys: string[]) => JSON.stringify(Object.keys(o).sort()) === JSON.stringify(keys);

/** A snapshot, checked like an answer: only the fields the page shows, each well formed. */
export function readSnapshot(file: unknown = snapshotFile, hidden: Set<string> = readHidden()): Omit<Sponsors, 'source'> {
  if (!isObject(file) || !sameKeys(file, ['asOf', 'count', 'names', 'wall'])) throw new Error('snapshot: not asOf, count, names and wall');
  const { asOf, count, names, wall } = file;
  if (typeof asOf !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(asOf)) throw new Error('snapshot: no date');
  if (!Number.isSafeInteger(count) || count < 0) throw new Error('snapshot: no count');
  if (!Array.isArray(wall) || wall.length > count) throw new Error('snapshot: no wall');
  for (const s of wall) {
    const ok =
      isObject(s) &&
      sameKeys(s, SNAPSHOT_KEYS) &&
      LOGIN.test(s.login) &&
      typeof s.name === 'string' &&
      webAddress(s.url) === s.url &&
      (s.size === 'large' || s.size === 'logo') &&
      isObject(s.logo) &&
      sameKeys(s.logo, LOGO_KEYS) &&
      s.logo.type in EXT &&
      s.logo.file === `${s.login.toLowerCase()}.${EXT[s.logo.type as SponsorLogo['type']]}` &&
      typeof s.logo.data === 'string' &&
      s.logo.data.length > 0;
    if (!ok) throw new Error(`snapshot: odd entry ${JSON.stringify(s?.login)}`);
  }
  if (!Array.isArray(names) || names.length > count) throw new Error('snapshot: no names');
  for (const n of names) {
    const ok =
      isObject(n) &&
      sameKeys(n, NAME_KEYS) &&
      LOGIN.test(n.login) &&
      typeof n.name === 'string' &&
      n.name.trim() !== '' &&
      n.url === `https://github.com/${n.login}`;
    if (!ok) throw new Error(`snapshot: odd name ${JSON.stringify(n?.login)}`);
  }
  const shown = (s: { login: string }) => !hidden.has(s.login.toLowerCase());
  return {
    asOf,
    count,
    wall: sortWall((wall as WallSponsor[]).filter(shown)),
    names: sortNames((names as NamedSponsor[]).filter(shown)),
  };
}

const env = (name: string): string | undefined =>
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env[name]?.trim() || undefined;

/**
 * One answer per build process, kept on globalThis: the page and the logo route may get their
 * own copy of this module in the build's chunks, and must still show the same sponsors.
 */
export const CACHE = Symbol.for('opensheetmusicdisplay.org/sponsors');
const store = globalThis as unknown as Record<symbol, Promise<Sponsors> | undefined>;

/** The wall and the count, once per build. */
export function getSponsors(): Promise<Sponsors> {
  return (store[CACHE] ??= (async () => {
    // A broken list of hidden sponsors fails the build: showing someone who asked to be left off
    // is worse than no build.
    readHidden();
    const snapshot = (): Sponsors => ({ ...readSnapshot(), source: 'snapshot' });
    const token = env('GITHUB_SPONSORS_TOKEN');
    if (!token) {
      console.warn(`[sponsors] GITHUB_SPONSORS_TOKEN not set: using the snapshot from ${snapshot().asOf}`);
      return snapshot();
    }
    try {
      const live: Sponsors = { ...(await fetchSponsors(token)), source: 'github' };
      console.log(`[sponsors] from GitHub: ${live.count} current sponsors, ${live.wall.length} on the wall, ${live.names.length} named`);
      return live;
    } catch (err) {
      // The message never holds the token: it comes from the status, the answer's shape or fetch.
      console.warn(`[sponsors] using the snapshot from ${snapshot().asOf}:`, (err as Error).message);
      return snapshot();
    }
  })());
}

/** The number of current sponsors, for the home page's proof strip. */
export async function getSponsorCount(): Promise<number> {
  return (await getSponsors()).count;
}
