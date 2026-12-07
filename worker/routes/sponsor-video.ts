/**
 * The sponsor screencast: the video on /blog/screencast-codebase-overview-typescript/ is for OSMD's
 * GitHub sponsors. A visitor signs in with GitHub; the Worker asks GitHub once whether that account
 * sponsors the organization "opensheetmusicdisplay" and, if so, gives the browser a signed cookie
 * that says "checked, until <time>". While that cookie is valid, the Worker puts the video's player
 * into the post on its way out. It replaces the WordPress plugin "Authenticate Sponsorware Videos
 * via GitHub".
 *
 * Addresses:
 *   GET  /api/sponsor-video/login     302 to GitHub's sign-in, with a fresh `state` in a cookie
 *   GET  /api/sponsor-video/callback  GitHub sends the visitor back here: check `state`, swap the
 *                                     code for a token, ask GitHub one question, revoke the token,
 *                                     303 to the post with the pass cookie, or with a message cookie
 *   POST /api/sponsor-video/logout    303 to the post, the cookie deleted
 *   GET, HEAD  the post               the site's answer for it, its box filled in for this visitor
 *
 * Switch. SPONSOR_VIDEO (a plain variable in wrangler.jsonc) turns all of this on only when it is
 * exactly "on". Off, the route steps aside (`next`): every one of its addresses, any method, gets
 * what it got before the route existed, and the post is the build with one neutral line in its box.
 * No build switch is needed: the build is the same either way and never holds the video's address.
 *
 * Fails closed. On, but any setting missing (this host's OAuth app, the cookie key, a usable video
 * address, the rate-limit binding): the API answers 503 and the box says sign-in isn't available.
 * Every error, a bad or missing `state`, a bad or expired cookie, and every GitHub failure ends
 * without the video; if building the page itself fails, the built page (the neutral line) goes out.
 * Nothing loads from Vimeo and no request goes to GitHub for a visitor who has not signed in and been
 * checked.
 *
 * The GitHub token. It is used for the one GraphQL query, and GitHub is asked to revoke it right
 * after (whatever the answer was). It is never stored, logged, put into a cookie or sent to the
 * browser. We ask for no scope: `viewerIsSponsoring` is about the signed-in account's own
 * sponsorship. Whether GitHub agrees for private sponsorships can only be seen with a real account;
 * README "The sponsor screencast" says how to read the log lines if it doesn't.
 *
 * Who passes (`mayWatch`): any current sponsor of any tier, one-time
 * sponsors included for as long as GitHub reports them as sponsoring, and the GitHub user ids in the
 * secret SPONSOR_VIDEO_ALLOW (the team, people of a company that sponsors as an organization).
 *
 * Cookies, all HttpOnly, Secure, SameSite=Lax (the callback is a top-level navigation from
 * github.com, which Strict would strip), Path=/, no Domain (__Host-):
 *   __Host-osmd_sponsor   `v1.<expiry in ms>.<HMAC-SHA-256 of "v1.<expiry>">`, keyed with
 *                         SPONSOR_VIDEO_COOKIE_KEY: a time and a signature, nothing about the person.
 *                         24 hours (COOKIE_HOURS). Changing the key signs everyone out. A cancelled
 *                         sponsorship keeps working until the cookie expires.
 *   __Host-osmd_sv_state  the sign-in's random state, 10 minutes, deleted by every callback answer.
 *   __Host-osmd_sv_msg    which message the box shows after a sign-in that didn't pass
 *                         ("not-sponsor", "retry", "cancelled"), 60 seconds, deleted by the page that
 *                         shows it. A cookie rather than ?video=… in the address, so the visit
 *                         statistics (which see page addresses) never learn the outcome.
 *
 * Two OAuth apps, picked by the request's host (`appFor`): production on opensheetmusicdisplay.org
 * and the preview on opensheetmusicdisplay-org.<account>.workers.dev. An OAuth app has one callback
 * host, and the same Worker answers on both. The callback address is built from fixed parts per app,
 * never from a parameter; GitHub refuses a redirect_uri that isn't the app's registered one.
 * Other hosts (a version preview, www.) have no app: there the box says sign-in isn't available.
 * localhost and 127.0.0.1 count as the preview app over plain http, for local runs and the tests.
 *
 * HTTPS. The API answers only over https (or on localhost): plain http gets 308 (GET) or 403, since
 * a browser drops Secure cookies over http and the sign-in could never finish (`isHttps`).
 *
 * No open redirect: every answer that sends the visitor somewhere names the post or GitHub's fixed
 * sign-in address; nothing from the request picks the target.
 *
 * Rate limit: SPONSOR_VIDEO_LIMIT (Cloudflare's rate-limit binding) counts login and callback
 * requests per visitor address (IPv6 by its /64, the kit's `limitKey`); over the limit, 429. Only
 * top-level navigations count: a request a page elsewhere makes in the background (an <img>, a
 * fetch) or in a hidden iframe is refused before it is counted, and a callback without any state
 * cookie goes back to the post uncounted, so neither can use up a reader's limit.
 *
 * Logs: one line per sign-in outcome ("sponsor-video: sponsor", "not-sponsor", "allowed",
 * "bad-state", "github token 500", "github graphql errors INSUFFICIENT_SCOPES" ...). Never a token,
 * a code, a login, an id or an address. (Workers Logs' invocation records hold the request's address
 * too, the callback's spent code and state included, until `invocation_logs` is off: README.)
 *
 * Cost for every other page: `match` compares the path with three strings; nothing else runs.
 */
import { limitKey } from '@phonicscore/astro-kit/worker/rate-limit.ts';
import type { Env, Next, Route } from '../env';

/** Cloudflare's streaming HTML rewriter, as far as this route uses it (the site has no workers-types). */
declare class HTMLRewriter {
  on(selector: string, handlers: { element: (element: { setInnerContent(content: string, options: { html: boolean }): unknown }) => void }): HTMLRewriter;
  transform(response: Response): Response;
}

const PREFIX = '/api/sponsor-video/';
const LOGIN = `${PREFIX}login`;
const CALLBACK = `${PREFIX}callback`;
const LOGOUT = `${PREFIX}logout`;
/** The one page with a sponsor video, and the box in it (src/content/blog/<slug>.md). */
const POST = '/blog/screencast-codebase-overview-typescript/';
const BOX = '[data-sponsor-video]';
const BOX_ID = 'sponsor-video';
const VIDEO_TITLE = 'Screencast: Codebase overview (Typescript)';

/** The GitHub account whose sponsors may watch. */
const SPONSORED = 'opensheetmusicdisplay';
const PRODUCTION_HOST = 'opensheetmusicdisplay.org';
/** The Worker's own workers.dev address, without a version prefix: opensheetmusicdisplay-org.<account>.workers.dev. */
const PREVIEW_HOST = /^opensheetmusicdisplay-org\.[a-z0-9-]+\.workers\.dev$/;

const COOKIE = '__Host-osmd_sponsor';
const STATE_COOKIE = '__Host-osmd_sv_state';
const MESSAGE_COOKIE = '__Host-osmd_sv_msg';
const COOKIE_HOURS = 24;
const STATE_MINUTES = 10;
const MESSAGE_SECONDS = 60;
/** Each GitHub call gets this long; a slow GitHub ends as "try again". */
const GITHUB_TIMEOUT_MS = 5_000;
const USER_AGENT = 'opensheetmusicdisplay.org sponsor-video';
/** The cookie key is a long random text; shorter means it was not set up as the README says. */
const MIN_KEY_LENGTH = 32;

type Message = 'not-sponsor' | 'retry' | 'cancelled';
const MESSAGES: readonly Message[] = ['not-sponsor', 'retry', 'cancelled'];

// ---------------------------------------------------------------------------------------------
// Answers

const BASE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
};

/** A plain-text answer that names the way back to the screencast. */
function text(url: URL, status: number, message: string, headers: Record<string, string> = {}): Response {
  const body = `${message}\n\nBack to the screencast: ${url.origin}${POST}\n`;
  return new Response(body, { status, headers: { ...BASE_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', ...headers } });
}

/** A redirect with the given cookies. `location` is always one of ours or GitHub's fixed sign-in. */
function redirect(status: 302 | 303 | 308, location: string, cookies: string[] = []): Response {
  const headers = new Headers({ ...BASE_HEADERS, Location: location });
  for (const cookie of cookies) headers.append('Set-Cookie', cookie);
  return new Response(null, { status, headers });
}

/** Back to the post's box. The address never carries the outcome (see the message cookie). */
const BACK_TO_POST = `${POST}#${BOX_ID}`;

const cookie = (name: string, value: string, maxAgeSeconds: number) =>
  `${name}=${value}; Max-Age=${maxAgeSeconds}; Path=/; Secure; HttpOnly; SameSite=Lax`;
const clearCookie = (name: string) => cookie(name, '', 0);

function readCookie(request: Request, name: string): string | null {
  for (const part of (request.headers.get('Cookie') ?? '').split(';')) {
    const eq = part.indexOf('=');
    if (eq > 0 && part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return null;
}

const isLocal = (host: string) => /^(localhost|127(\.\d{1,3}){3}|\[::1\])$/.test(host);

/**
 * Whether this request came over https. At Cloudflare the URL says so. X-Forwarded-Proto lets the
 * tests (plain http into workerd) stand in for https; a client that fakes it over real http gains
 * nothing, because its browser drops the Secure cookies and the sign-in ends in "try again".
 */
const isHttps = (request: Request, url: URL) =>
  url.protocol === 'https:' || isLocal(url.hostname) || request.headers.get('X-Forwarded-Proto') === 'https';

// ---------------------------------------------------------------------------------------------
// Settings

interface App {
  clientId: string;
  clientSecret: string;
  /** The callback address registered with this OAuth app. */
  redirectUri: string;
}

type Limiter = { limit: (options: { key: string }) => Promise<{ success: boolean }> };

interface Config {
  app: App;
  cookieKey: string;
  embedUrl: string;
  allow: Set<number>;
  limiter: Limiter;
}

/** A host this Worker has an OAuth app for, configured or not (so a missing setting there is worth a log line). */
const hostWithApp = (host: string) => host === PRODUCTION_HOST || PREVIEW_HOST.test(host) || isLocal(host);

/**
 * The OAuth app for the host this request came to, or null (a host without an app, or its secrets
 * unset). The host decides which client id the visitor is sent to GitHub with, so a preview can
 * never use the production app or the other way round.
 */
function appFor(url: URL, env: Env): App | null {
  const host = url.hostname;
  if (host === PRODUCTION_HOST) {
    if (!env.GITHUB_OAUTH_CLIENT_ID || !env.GITHUB_OAUTH_CLIENT_SECRET) return null;
    return { clientId: env.GITHUB_OAUTH_CLIENT_ID, clientSecret: env.GITHUB_OAUTH_CLIENT_SECRET, redirectUri: `https://${PRODUCTION_HOST}${CALLBACK}` };
  }
  if (PREVIEW_HOST.test(host) || isLocal(host)) {
    if (!env.GITHUB_OAUTH_PREVIEW_CLIENT_ID || !env.GITHUB_OAUTH_PREVIEW_CLIENT_SECRET) return null;
    // url.host keeps a local port; a workers.dev address has none.
    const origin = isLocal(host) ? `http://${url.host}` : `https://${host}`;
    return { clientId: env.GITHUB_OAUTH_PREVIEW_CLIENT_ID, clientSecret: env.GITHUB_OAUTH_PREVIEW_CLIENT_SECRET, redirectUri: `${origin}${CALLBACK}` };
  }
  return null;
}

/**
 * The player address from SPONSOR_VIDEO_EMBED_URL, or null when it isn't a Vimeo player address.
 * Only player.vimeo.com: the privacy policy names Vimeo, and nothing else may load into the page.
 * dnt=1 asks Vimeo's player not to track (no cookies, no analytics), as the policy says.
 */
function embedAddress(raw: string | undefined): string | null {
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.hostname !== 'player.vimeo.com' || !url.pathname.startsWith('/video/')) return null;
  url.searchParams.set('dnt', '1');
  return url.href;
}

/** SPONSOR_VIDEO_ALLOW: GitHub user ids (whole numbers), separated by commas or spaces. Anything else is ignored. */
function allowList(raw: string | undefined): Set<number> {
  const ids = new Set<number>();
  for (const part of (raw ?? '').split(/[\s,]+/)) if (/^\d{1,12}$/.test(part)) ids.add(Number(part));
  return ids;
}

/** Everything the gate needs for this request, or the names of what is missing (never values). */
function config(url: URL, env: Env): { ok: true; config: Config } | { ok: false; missing: string[] } {
  const missing: string[] = [];
  const app = appFor(url, env);
  if (!app) missing.push(hostWithApp(url.hostname) ? 'this host\'s GITHUB_OAUTH_*CLIENT_ID/SECRET' : 'an OAuth app for this host');
  const cookieKey = env.SPONSOR_VIDEO_COOKIE_KEY ?? '';
  if (cookieKey.length < MIN_KEY_LENGTH) missing.push('SPONSOR_VIDEO_COOKIE_KEY');
  const embedUrl = embedAddress(env.SPONSOR_VIDEO_EMBED_URL);
  if (!embedUrl) missing.push('SPONSOR_VIDEO_EMBED_URL');
  // No working binding means no limit; the gate stays closed rather than run without one.
  const limiter = typeof env.SPONSOR_VIDEO_LIMIT?.limit === 'function' ? env.SPONSOR_VIDEO_LIMIT : null;
  if (!limiter) missing.push('SPONSOR_VIDEO_LIMIT');
  if (missing.length || !app || !embedUrl || !limiter) return { ok: false, missing };
  return { ok: true, config: { app, cookieKey, embedUrl, allow: allowList(env.SPONSOR_VIDEO_ALLOW), limiter } };
}

// ---------------------------------------------------------------------------------------------
// The signed cookie and the state

const encoder = new TextEncoder();

function base64url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64url(text: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return null;
  try {
    const binary = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(binary, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

const hmacKey = (key: string, usage: 'sign' | 'verify') =>
  crypto.subtle.importKey('raw', encoder.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, [usage]);

/** A new cookie value that is valid until now + COOKIE_HOURS. */
async function signedPass(key: string, now: number): Promise<string> {
  const payload = `v1.${now + COOKIE_HOURS * 3600_000}`;
  const signature = await crypto.subtle.sign('HMAC', await hmacKey(key, 'sign'), encoder.encode(payload));
  return `${payload}.${base64url(new Uint8Array(signature))}`;
}

/**
 * True only for a cookie this key signed whose time has not run out. The signature covers the
 * version and the expiry, so neither can be changed; crypto.subtle.verify compares in constant
 * time. An expiry further out than COOKIE_HOURS from now was not made by this code: refused. The
 * signature must be in its one canonical spelling (the last base64url character carries two unused
 * bits, so four spellings decode to the same bytes): one cookie, one accepted text.
 */
async function validPass(value: string | null, key: string, now: number): Promise<boolean> {
  const match = /^(v1\.(\d{13}))\.([A-Za-z0-9_-]{43})$/.exec(value ?? '');
  if (!match) return false;
  const expiry = Number(match[2]);
  if (!(expiry > now) || expiry > now + COOKIE_HOURS * 3600_000) return false;
  const signature = fromBase64url(match[3]);
  if (!signature || base64url(signature) !== match[3]) return false;
  return crypto.subtle.verify('HMAC', await hmacKey(key, 'verify'), signature, encoder.encode(match[1]));
}

/** Equal in constant time: both sides hashed to 32 bytes, then compared without an early exit. */
async function sameText(given: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([given, expected].map((t) => crypto.subtle.digest('SHA-256', encoder.encode(t))));
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

// ---------------------------------------------------------------------------------------------
// GitHub

class GitHubError extends Error {}

/** A fetch to GitHub with the timeout; a network failure or timeout becomes a GitHubError. */
async function github(step: string, url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, { ...init, redirect: 'manual', signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS) });
  } catch {
    throw new GitHubError(`github ${step} unreachable`);
  }
}

/** The code from the callback for an access token (GitHub's web application flow). */
async function exchangeCode(app: App, code: string): Promise<string> {
  const res = await github('token', 'https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': USER_AGENT },
    body: JSON.stringify({ client_id: app.clientId, client_secret: app.clientSecret, code, redirect_uri: app.redirectUri }),
  });
  if (res.status !== 200) throw new GitHubError(`github token ${res.status}`);
  const body = (await res.json().catch(() => null)) as { access_token?: unknown; error?: unknown } | null;
  if (typeof body?.access_token === 'string' && body.access_token) return body.access_token;
  // GitHub answers 200 with an error code (bad_verification_code ...): log the code, a fixed word.
  const reason = typeof body?.error === 'string' && /^[a-z_]{1,40}$/.test(body.error) ? body.error : 'no token';
  throw new GitHubError(`github token ${reason}`);
}

interface Viewer {
  id: number;
  sponsoring: boolean;
}

/** The one question, asked with the visitor's own token: who are you, and do you sponsor us now? */
async function askGitHub(token: string): Promise<Viewer> {
  const query = `query { viewer { databaseId } organization(login: "${SPONSORED}") { viewerIsSponsoring } }`;
  const res = await github('graphql', 'https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': USER_AGENT },
    body: JSON.stringify({ query }),
  });
  if (res.status !== 200) throw new GitHubError(`github graphql ${res.status}`);
  const body = (await res.json().catch(() => null)) as {
    data?: { viewer?: { databaseId?: unknown } | null; organization?: { viewerIsSponsoring?: unknown } | null } | null;
    errors?: { type?: unknown }[];
  } | null;
  if (!body || typeof body !== 'object') throw new GitHubError('github graphql unreadable');
  // Any error, even next to data: no decision, so no video. GitHub's error type (a fixed upper-case
  // code such as INSUFFICIENT_SCOPES) goes into the log, so a wrong scope assumption shows there.
  if (Array.isArray(body.errors) && body.errors.length) {
    const type = body.errors[0]?.type;
    throw new GitHubError(`github graphql errors${typeof type === 'string' && /^[A-Z_]{1,40}$/.test(type) ? ` ${type}` : ''}`);
  }
  const id = body.data?.viewer?.databaseId;
  const sponsoring = body.data?.organization?.viewerIsSponsoring;
  if (typeof id !== 'number' || typeof sponsoring !== 'boolean') throw new GitHubError('github graphql unexpected answer');
  return { id, sponsoring };
}

/** Asks GitHub to revoke this one token. A failure is logged; the token is held by nobody either way. */
async function revoke(app: App, token: string): Promise<void> {
  try {
    const res = await github('revoke', `https://api.github.com/applications/${encodeURIComponent(app.clientId)}/token`, {
      method: 'DELETE',
      headers: {
        Authorization: `Basic ${btoa(`${app.clientId}:${app.clientSecret}`)}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': USER_AGENT,
      },
      body: JSON.stringify({ access_token: token }),
    });
    if (res.status !== 204) console.error(`sponsor-video: github revoke ${res.status}`);
  } catch {
    console.error('sponsor-video: github revoke unreachable');
  }
}

/** Who may watch: any current sponsor, any tier, one-time ones while GitHub counts them; and the allow list. */
function mayWatch(viewer: Viewer, allow: Set<number>): 'sponsor' | 'allowed' | false {
  if (viewer.sponsoring) return 'sponsor';
  if (allow.has(viewer.id)) return 'allowed';
  return false;
}

// ---------------------------------------------------------------------------------------------
// The three API addresses

/**
 * Only a top-level navigation (the visitor's own click, or GitHub sending them back) may sign in. A
 * request a page elsewhere makes in the background (<img>, fetch: Sec-Fetch-Mode no-cors, cors ...)
 * or in a frame (an iframe navigates too, but with Sec-Fetch-Dest iframe) is refused before it
 * counts against the visitor's rate limit. Browsers without the headers are let through.
 */
function isNavigation(request: Request): boolean {
  const mode = request.headers.get('Sec-Fetch-Mode');
  const dest = request.headers.get('Sec-Fetch-Dest');
  return (!mode || mode === 'navigate') && (!dest || dest === 'document');
}

async function overLimit(request: Request, config: Config): Promise<boolean> {
  const { success } = await config.limiter.limit({ key: limitKey(request.headers.get('CF-Connecting-IP')) });
  return !success;
}

const tooMany = (url: URL) => text(url, 429, 'Too many sign-in attempts from this address. Please try again in a minute.', { 'Retry-After': '60' });

async function login(request: Request, url: URL, config: Config): Promise<Response> {
  if (await overLimit(request, config)) return tooMany(url);
  const state = base64url(crypto.getRandomValues(new Uint8Array(32)));
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', config.app.clientId);
  authorize.searchParams.set('redirect_uri', config.app.redirectUri);
  authorize.searchParams.set('state', state);
  authorize.searchParams.set('allow_signup', 'false');
  // No `scope`: viewerIsSponsoring is asked about the viewer's own sponsorship.
  return redirect(302, authorize.href, [cookie(STATE_COOKIE, state, STATE_MINUTES * 60)]);
}

async function callback(request: Request, url: URL, config: Config): Promise<Response> {
  // No state cookie at all: this browser never started a sign-in here (a link from elsewhere, an old
  // bookmark). Back to the post without a message and without counting: nothing is read from the
  // request, nothing is asked of GitHub, and no cookie is set.
  if (readCookie(request, STATE_COOKIE) === null) {
    console.log('sponsor-video: no-sign-in-started');
    return redirect(303, BACK_TO_POST);
  }
  if (await overLimit(request, config)) return tooMany(url);
  // Every answer from here on deletes the state cookie. (The check itself is stateless: the same
  // state pair would pass twice, but GitHub's code is single-use and the state only binds the browser.)
  const done = (extra: string[]) => redirect(303, BACK_TO_POST, [clearCookie(STATE_COOKIE), ...extra]);
  const withMessage = (message: Message) => done([cookie(MESSAGE_COOKIE, message, MESSAGE_SECONDS)]);

  const code = url.searchParams.get('code') ?? '';
  const state = url.searchParams.get('state') ?? '';
  const expected = readCookie(request, STATE_COOKIE) ?? '';
  // CSRF: the state GitHub hands back must be the one this browser was given at login.
  if (!/^[A-Za-z0-9_-]{43}$/.test(expected) || !(await sameText(state, expected))) {
    console.log('sponsor-video: bad-state');
    return withMessage('retry');
  }
  // The visitor said no on GitHub's page.
  if (url.searchParams.get('error') === 'access_denied') {
    console.log('sponsor-video: cancelled');
    return withMessage('cancelled');
  }
  if (!/^[A-Za-z0-9_-]{1,100}$/.test(code)) {
    console.log('sponsor-video: no-code');
    return withMessage('retry');
  }

  let token: string;
  try {
    token = await exchangeCode(config.app, code);
  } catch (err) {
    console.error(`sponsor-video: ${err instanceof GitHubError ? err.message : 'github token failed'}`);
    return withMessage('retry');
  }

  let verdict: 'sponsor' | 'allowed' | false;
  try {
    verdict = mayWatch(await askGitHub(token), config.allow);
  } catch (err) {
    console.error(`sponsor-video: ${err instanceof GitHubError ? err.message : 'github graphql failed'}`);
    return withMessage('retry');
  } finally {
    // Whatever the answer, the token is not needed any more.
    await revoke(config.app, token);
  }

  if (!verdict) {
    console.log('sponsor-video: not-sponsor');
    return withMessage('not-sponsor');
  }
  console.log(`sponsor-video: ${verdict}`);
  const pass = await signedPass(config.cookieKey, Date.now());
  return done([cookie(COOKIE, pass, COOKIE_HOURS * 3600), clearCookie(MESSAGE_COOKIE)]);
}

/** Only the post's own sign-out button: a page elsewhere must not sign the visitor out. */
function sameOrigin(request: Request, url: URL): boolean {
  const site = request.headers.get('Sec-Fetch-Site');
  if (site && site !== 'same-origin') return false;
  return request.headers.get('Origin') === url.origin;
}

function logout(request: Request, url: URL): Response {
  if (!sameOrigin(request, url)) return text(url, 403, 'Sign out from the screencast page.');
  return redirect(303, BACK_TO_POST, [clearCookie(COOKIE)]);
}

// ---------------------------------------------------------------------------------------------
// The post

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SUPPORT = '<a href="mailto:support@opensheetmusicdisplay.org">support@opensheetmusicdisplay.org</a>';
const signInButton = (label: string) => `<a class="btn btn-primary" href="${LOGIN}">${label}</a>`;
const ACTIONS = 'style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;margin:1rem 0 0"';

/** What the box holds, for each state. The build's own line stays while the switch is off. */
const BOXES = {
  signIn: `<p style="margin:0"><strong>The video of this screencast is for OSMD's sponsors on GitHub.</strong> Sign in with GitHub and we ask GitHub whether your account sponsors OSMD. We keep nothing about you: your browser gets a cookie that says the check passed, for ${COOKIE_HOURS} hours.</p>
<p ${ACTIONS}>${signInButton('Sign in with GitHub')} <a href="/sponsor/">Not a sponsor yet? See the tiers</a></p>`,
  'not-sponsor': `<p style="margin:0"><strong>GitHub says the account you signed in with doesn't sponsor OSMD right now.</strong> Signed in with the wrong account? Switch accounts on github.com and try again. If you sponsor through your company, or think this is wrong, write to ${SUPPORT}.</p>
<p ${ACTIONS}>${signInButton('Sign in with GitHub again')} <a href="/sponsor/">Sponsor OSMD</a></p>`,
  retry: `<p style="margin:0"><strong>The check with GitHub didn't work.</strong> Please try again in a minute. If it keeps failing, write to ${SUPPORT}.</p>
<p ${ACTIONS}>${signInButton('Sign in with GitHub again')}</p>`,
  cancelled: `<p style="margin:0"><strong>You cancelled the sign-in at GitHub, so nothing was checked.</strong> The video of this screencast is for OSMD's sponsors on GitHub.</p>
<p ${ACTIONS}>${signInButton('Sign in with GitHub')} <a href="/sponsor/">Not a sponsor yet? See the tiers</a></p>`,
  unavailable: `<p style="margin:0">The video of this screencast is for OSMD's sponsors on GitHub. Signing in isn't available right now: sponsors can write to ${SUPPORT}.</p>`,
  video: (embedUrl: string) => `<div style="position:relative;aspect-ratio:16/9;width:100%;border-radius:0.5rem;overflow:hidden;background:#000">
<iframe src="${escapeHtml(embedUrl)}" title="${escapeHtml(VIDEO_TITLE)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>
</div>
<form method="post" action="${LOGOUT}" ${ACTIONS}><span>Signed in with GitHub.</span> <button type="submit" class="btn btn-secondary">Sign out</button></form>`,
};

type BoxState = 'signIn' | Message | 'unavailable' | 'video';

/** Which box this visitor gets. Only a valid cookie gives the video; the message cookie only picks a text. */
async function boxState(request: Request, url: URL, env: Env): Promise<{ state: BoxState; embedUrl?: string }> {
  const settings = config(url, env);
  if (!settings.ok) {
    // On a host that has no app at all (www., a version preview) that is expected: no log line per view.
    if (hostWithApp(url.hostname)) console.error(`sponsor-video closed: ${settings.missing.join(', ')} not set`);
    return { state: 'unavailable' };
  }
  if (await validPass(readCookie(request, COOKIE), settings.config.cookieKey, Date.now())) {
    return { state: 'video', embedUrl: settings.config.embedUrl };
  }
  const message = readCookie(request, MESSAGE_COOKIE);
  return { state: MESSAGES.find((m) => m === message) ?? 'signIn' };
}

/** The visitor's request as a plain GET without conditional or range headers: never a 304 or a slice. */
function plainGet(request: Request): Request {
  const headers = new Headers(request.headers);
  for (const name of ['If-None-Match', 'If-Modified-Since', 'If-Match', 'If-Unmodified-Since', 'If-Range', 'Range']) headers.delete(name);
  return new Request(request.url, { method: 'GET', headers });
}

/**
 * The post with its box filled in. It starts from what the site would answer anyway (`next`: the
 * language redirect, else the build), asked as a plain GET, so a redirect still goes out as it
 * would and a cached copy can never stand in for this visitor's box. The answer is `no-store` for
 * everyone while the switch is on: it depends on the cookies. If anything here throws, the built
 * page goes out as it is (the neutral line, no video).
 */
async function post(request: Request, url: URL, env: Env, next: Next): Promise<Response> {
  try {
    const page = await next(plainGet(request));
    if (page.status !== 200 || !(page.headers.get('Content-Type') ?? '').startsWith('text/html')) return page;
    const { state, embedUrl } = await boxState(request, url, env);
    const html = state === 'video' ? BOXES.video(embedUrl!) : BOXES[state];
    const rewritten = new HTMLRewriter().on(BOX, { element: (el) => void el.setInnerContent(html, { html: true }) }).transform(page);
    const headers = new Headers(rewritten.headers);
    headers.set('Cache-Control', 'private, no-store');
    headers.set('Vary', 'Cookie');
    for (const name of ['ETag', 'Last-Modified', 'Content-Length', 'CF-Cache-Status', 'Age']) headers.delete(name);
    // A message is shown once: deleted by the GET that shows it, not by a HEAD (which shows nothing).
    if (request.method === 'GET' && readCookie(request, MESSAGE_COOKIE) !== null) headers.append('Set-Cookie', clearCookie(MESSAGE_COOKIE));
    return new Response(request.method === 'HEAD' ? null : rewritten.body, { status: 200, headers });
  } catch {
    console.error('sponsor-video: building the post failed, the built page went out');
    return env.ASSETS.fetch(new Request(new URL(POST, url.origin), { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
  }
}

// ---------------------------------------------------------------------------------------------

export const sponsorVideoRoute: Route = {
  match: (url) => url.pathname === POST || url.pathname.startsWith(PREFIX) || url.pathname === PREFIX.slice(0, -1),
  async handle(request: Request, env: Env, next: Next): Promise<Response> {
    // Switched off: step aside. Every address answers exactly as without this route.
    if (env.SPONSOR_VIDEO !== 'on') return next();
    const url = new URL(request.url);
    if (url.pathname === POST) return request.method === 'GET' || request.method === 'HEAD' ? post(request, url, env, next) : next();

    const routes: Record<string, string> = { [LOGIN]: 'GET', [CALLBACK]: 'GET', [LOGOUT]: 'POST' };
    const method = routes[url.pathname];
    if (!method) return text(url, 404, 'Not found.');
    if (request.method !== method) return text(url, 405, `Use ${method}.`, { Allow: method });
    if (!isHttps(request, url)) {
      // (workerd's URL ignores a protocol change, so the address is built by hand)
      return method === 'GET' ? redirect(308, `https://${url.host}${url.pathname}${url.search}`) : text(url, 403, 'Use https://.');
    }

    // Signing out needs no setting: it only deletes the cookie.
    if (url.pathname === LOGOUT) return logout(request, url);
    if (!isNavigation(request)) return text(url, 403, 'Sign in from the screencast page.');
    const settings = config(url, env);
    if (!settings.ok) {
      console.error(`sponsor-video closed: ${settings.missing.join(', ')} not set`);
      return text(url, 503, 'Signing in for the sponsor screencast is not available right now.');
    }
    return url.pathname === LOGIN ? login(request, url, settings.config) : callback(request, url, settings.config);
  },
};
