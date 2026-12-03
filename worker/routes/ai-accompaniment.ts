/**
 * /demos/ai-accompaniment/: the AI accompaniment demo, for invited testers, and its API, ported
 * from the WordPress demo. Instead of passing the browser's requests on to the AI services, the
 * Worker speaks to them itself (worker/routes/ai-providers.ts) and the
 * browser only ever talks to this route. Every generation costs money, so:
 *
 * HTTPS only. A plain-http request (other than to localhost, for local runs) is sent to https
 * (308 for GET and HEAD) or refused (403) before any credentials are asked for, so Basic never
 * travels in clear from this route; every answer carries HSTS. The zone should still have
 * "Always Use HTTPS" on, so Cloudflare redirects before the Worker runs.
 *
 * Switch. Unless the plain variable AI_DEMO is exactly "on", every address under
 * /demos/ai-accompaniment answers the site's ordinary 404 page, before anything below: no 503, no
 * login prompt, no database, no service (README, "The AI accompaniment demo switch").
 *
 * Login. Everything under /demos/ai-accompaniment (the page, its script, the MP3 encoder, the
 * API) asks for HTTP Basic credentials, compared in constant time against AI_DEMO_USER and
 * AI_DEMO_PASSWORD. Without both secrets, or without the DB binding, the route answers 503 to
 * everything (fails closed).
 * The guard against guessing (AI_DEMO_LOGIN_FAILURES_PER_HOUR, per full IP address and UTC hour):
 * every request with credentials is counted first, in one statement that returns the new count,
 * and only then compared; a right login takes its count back. So however many guesses arrive at
 * once, at most that many in an hour get an answer other than 429, right password or not. It is
 * per full address: someone with many addresses (an IPv6 /64) gets that many tries per address.
 * The real protection is a long random password (20+ random characters). 0 switches the guard
 * off (the password alone protects); it does not lock everyone out.
 *
 * Limits, counted in D1 (worker/ai-schema.sql), reset at midnight UTC:
 *   AI_DEMO_VISITOR_PER_DAY   generations per visitor per day
 *   AI_DEMO_TOTAL_PER_DAY     generations for the whole demo per day
 *   one generation at a time per visitor; three times the visitor limit in attempts, refused
 *   ones included. Only an explicit refusal by the service (an HTTP 4xx, or an error body) is
 *   free; everything else that may have started paid work counts: a timeout, a 5xx, an
 *   unreadable answer, a connection lost after the request may have gone out.
 * Reaching a limit answers 429 before any service is called. A visitor is an HMAC-SHA-256 of
 * the IP address and the day (the hour for login failures), keyed with SHA-256 of a fixed label
 * and both login secrets: no new secret, and the address can't be recovered from the table by
 * trying all 2^32 of them. Changing the password changes every hash, which resets that day's
 * per-visitor counts.
 *
 * Not an open proxy. The browser sends an MP3, a model id and three checked numbers; hosts,
 * paths, methods and every other parameter are fixed in ai-providers.ts and ai-models.ts.
 * Results are fetched by the Worker from the addresses the service reported, and only from the
 * hosts in RESULT_HOSTS. Same-origin only (Origin on POST, Sec-Fetch-Site), no CORS, uploads up
 * to AI_DEMO_MAX_UPLOAD_BYTES, results up to 30 MB, `Cache-Control: no-store` on every answer.
 *
 * Workers' limits. A generation runs for seconds to minutes at the service; no request here
 * waits for it. POST /api/jobs makes at most two requests to the service (upload, start) with a
 * deadline of AI_DEMO_PROVIDER_TIMEOUT_MS each, GET /api/jobs/<id> at most one (and only every
 * 4 seconds per job, whoever asks), GET .../audio/<n> one to three (redirects to allowed hosts)
 * and streams the file through without holding it. Request bodies stay far below the 100 MB
 * Workers accept.
 * CPU: the base64 for Runware and kie.ai costs about 20 ms per MB (120 to 150 ms for 6 MB). On
 * the Free plan's 10 ms that fails every upload above about half a megabyte, so the demo needs
 * the Paid plan. The encoding runs before the slot is reserved, so a CPU stop there costs no
 * generation. A stop after the reservation (while the body is serialized and sent) leaves a
 * job in `submitting`; it ends as failed after STARTING_GIVE_UP_MS and counts, since the request
 * may have reached the service.
 * Jobs end: `submitting` after STARTING_GIVE_UP_MS, `running` after GIVE_UP_MS (20 minutes).
 *
 * The keys (RUNWARE_API_KEY, MUREKA_API_KEY, KIE_API_KEY) are Worker secrets, sent only in the
 * Authorization header to the API hosts. They never appear in an answer or a log: logs name the
 * service and the kind of failure only, and every text a service writes (messages, status
 * words, reasons) goes through `cleaner`: every secret and the base64 form of the login removed
 * first, then shortened.
 *
 * API (paths under /demos/ai-accompaniment/api/), JSON answers with an `error` text on failure:
 *   GET  limits                        {visitor: {used, limit}, total: {used, limit}, running, resetsAt}
 *   POST jobs?model=<id>[&bpm=&key=&beats=]   body: the MP3 (audio/mpeg)
 *        202 {id, status: "running"}   started
 *        400 bad parameters  403 not same-origin  411 no length  413 too large  415 not an MP3
 *        429 a limit (`limit`: "visitor" | "total" | "running" | "attempts", Retry-After)
 *        500 the service started but the demo could not record it (`counted`: true)
 *        502 the service refused or failed (`counted`: false only for an explicit refusal)
 *        503 that service's key is not set  504 the service didn't answer in time (counted)
 *   GET  jobs/<id>                     {id, model, status: running|done|failed, stage, error, clips: [{index, seconds, available}]}
 *   GET  jobs/<id>/audio/<n>           the clip's MP3, streamed; 502 when its host is not allowed
 * Unauthenticated: 401 with WWW-Authenticate. Plain http: 308 to https (GET, HEAD) or 403.
 * Other paths under api/: 404.
 */
import type { Env, Route } from '../env';
import { KEY_SECRET, PROVIDER_NAME, modelById, type Provider } from './ai-models';
import { ProviderError, poll, prepare, resultHostAllowed, submit, type Clip, type MusicSettings } from './ai-providers';

const PREFIX = '/demos/ai-accompaniment';
const API_PREFIX = `${PREFIX}/api/`;
const REALM = 'OSMD AI accompaniment demo';

/** Used when a variable is missing or not a number: low, so a lost variable costs little. */
const DEFAULTS = {
  AI_DEMO_VISITOR_PER_DAY: 3,
  AI_DEMO_TOTAL_PER_DAY: 20,
  AI_DEMO_LOGIN_FAILURES_PER_HOUR: 10,
  AI_DEMO_MAX_UPLOAD_BYTES: 6 * 1024 * 1024,
  AI_DEMO_PROVIDER_TIMEOUT_MS: 45_000,
} as const;
type LimitName = keyof typeof DEFAULTS;

const POLL_EVERY_MS = 4_000;
const POLL_TIMEOUT_MS = 15_000;
/** A job still running after this long is given up (kie.ai's slowest task took about 5 minutes). */
const GIVE_UP_MS = 20 * 60_000;
/** A job still `submitting` after this long never got its start recorded: it ends as failed. */
const startingGiveUpMs = (env: Env) => Math.max(3 * 60_000, 2 * limit(env, 'AI_DEMO_PROVIDER_TIMEOUT_MS') + 30_000);
const DOWNLOAD_TIMEOUT_MS = 60_000;
const MAX_RESULT_BYTES = 30 * 1024 * 1024;
/** Jobs and login counts older than this are deleted whenever the page asks for its limits. */
const KEEP_MS = 7 * 24 * 3600_000;

const SECRETS = ['AI_DEMO_USER', 'AI_DEMO_PASSWORD', 'RUNWARE_API_KEY', 'MUREKA_API_KEY', 'KIE_API_KEY'] as const;

// ---- D1, as far as this route uses it ----
interface D1Stmt {
  bind(...values: unknown[]): D1Stmt;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number } }>;
}
interface D1 {
  prepare(sql: string): D1Stmt;
}
interface JobRow {
  id: string;
  day: string;
  visitor: string;
  created_at: number;
  model: string;
  provider: Provider;
  status: 'submitting' | 'running' | 'done' | 'failed' | 'rejected';
  provider_task: string | null;
  stage: string | null;
  results: string | null;
  error: string | null;
  polled_at: number;
}

// ---- answers ----
const BASE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};
const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...BASE_HEADERS, 'Content-Type': 'application/json; charset=utf-8', ...headers } });
const text = (status: number, message: string, headers: Record<string, string> = {}) =>
  new Response(`${message}\n`, { status, headers: { ...BASE_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', ...headers } });
const challenge = () =>
  text(401, 'This demo is for invited testers. Please sign in.', { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"` });

const base64Of = (text: string) => {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
};

/**
 * The one function every text from a service goes through before it is stored, logged or sent:
 * every secret and the base64 form of the login (as an Authorization header carries it) removed
 * first, whitespace folded, then cut to `max` characters, so a secret can't survive half-cut.
 */
function cleaner(env: Env) {
  const secrets: string[] = SECRETS.map((name) => env[name] ?? '').filter((v) => v.length >= 4);
  if (env.AI_DEMO_USER && env.AI_DEMO_PASSWORD) {
    const login = base64Of(`${env.AI_DEMO_USER}:${env.AI_DEMO_PASSWORD}`);
    secrets.push(login, login.replace(/=+$/, ''));
  }
  secrets.sort((a, b) => b.length - a.length);
  return (text: unknown, max = 160): string => {
    let out = String(text ?? '');
    for (const secret of secrets) out = out.split(secret).join('[redacted]');
    return out.replace(/\s+/g, ' ').trim().slice(0, max);
  };
}

function limit(env: Env, name: LimitName): number {
  const n = Number.parseInt(String(env[name] ?? ''), 10);
  return Number.isFinite(n) && n >= 0 ? n : DEFAULTS[name];
}

/** localhost and loopback: the only hosts this route answers over plain http (local runs, tests). */
const isLocal = (host: string) => /^(localhost|127(\.\d{1,3}){3}|\[::1\])$/.test(host) || host.endsWith('.localhost');

const utcDay = (now: number) => new Date(now).toISOString().slice(0, 10);
const utcHour = (now: number) => new Date(now).toISOString().slice(0, 13);
const nextMidnight = (now: number) => {
  const d = new Date(now);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
};

async function sha256(input: string): Promise<ArrayBuffer> {
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
}
const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

/**
 * Who a visitor is in the tables: HMAC-SHA-256 of `<ip>|<day or hour>`, keyed with SHA-256 of a
 * fixed label and both login secrets (see the header). Without the secrets the address can't be
 * found by hashing every possible one.
 */
async function visitorId(env: Env, ip: string, period: string): Promise<string> {
  const keyBytes = await sha256(`osmd-ai-demo visitor key\u0000${env.AI_DEMO_USER}\u0000${env.AI_DEMO_PASSWORD}`);
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${ip}|${period}`)));
}

/** Equal in constant time: both sides hashed to 32 bytes, then compared without an early exit. */
async function sameText(given: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  const subtle = crypto.subtle as SubtleCrypto & { timingSafeEqual?: (x: ArrayBuffer, y: ArrayBuffer) => boolean };
  if (typeof subtle.timingSafeEqual === 'function') return subtle.timingSafeEqual(a, b);
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

/** user and password from `Authorization: Basic …`, or null. */
function basicCredentials(header: string | null): { user: string; password: string } | null {
  const match = /^Basic\s+([A-Za-z0-9+/=]+)\s*$/i.exec(header ?? '');
  if (!match) return null;
  try {
    const bytes = Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const colon = decoded.indexOf(':');
    return colon < 0 ? null : { user: decoded.slice(0, colon), password: decoded.slice(colon + 1) };
  } catch {
    return null;
  }
}

/** The path as the asset layer might read it: decoded, \ as /, no doubled slashes, lower case. */
function normalizedPath(url: URL): string {
  let path = url.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    /* keep it encoded */
  }
  return path.replace(/\\/g, '/').replace(/\/{2,}/g, '/').toLowerCase();
}

/** Compares the credentials of an `Authorization: Basic …` header in constant time. */
async function rightLogin(header: string, env: Env): Promise<boolean> {
  const given = basicCredentials(header);
  const userOk = await sameText(given?.user ?? '', env.AI_DEMO_USER!);
  const passwordOk = await sameText(given?.password ?? '', env.AI_DEMO_PASSWORD!);
  return !!given && userOk && passwordOk;
}

/**
 * null when the login is right; else the answer: 401, or 429 once this address has used up its
 * attempts for the hour. Counted first, compared after (see the header).
 */
async function checkLogin(request: Request, env: Env, db: D1, ip: string, now: number): Promise<Response | null> {
  const header = request.headers.get('Authorization');
  if (!header) return challenge();
  const cap = limit(env, 'AI_DEMO_LOGIN_FAILURES_PER_HOUR');
  if (cap === 0) return (await rightLogin(header, env)) ? null : challenge();

  const hour = utcHour(now);
  const who = await visitorId(env, ip, hour);
  const counted = await db
    .prepare(
      'INSERT INTO ai_demo_login_failures (visitor, hour, count) VALUES (?1, ?2, 1) ' +
        'ON CONFLICT (visitor, hour) DO UPDATE SET count = count + 1 RETURNING count',
    )
    .bind(who, hour)
    .first<{ count: number }>();
  const ok = await rightLogin(header, env);
  // A right login was never a failure: take its count back, whatever the answer.
  if (ok) await db.prepare('UPDATE ai_demo_login_failures SET count = count - 1 WHERE visitor = ?1 AND hour = ?2').bind(who, hour).run();
  if ((counted?.count ?? 1) > cap) {
    return text(429, 'Too many wrong logins from this address. Please try again in an hour.', { 'Retry-After': '3600' });
  }
  return ok ? null : challenge();
}

/** Same-origin requests only: a page elsewhere must not start (or read) generations with the tester's login. */
function sameOrigin(request: Request, url: URL): boolean {
  const site = request.headers.get('Sec-Fetch-Site');
  if (site && site !== 'same-origin') return false;
  const origin = request.headers.get('Origin');
  if (request.method === 'POST') return origin === url.origin;
  return !origin || origin === url.origin;
}

/** An MP3 starts with an ID3 tag or an MPEG audio frame header. */
const isMp3 = (b: Uint8Array) =>
  b.length >= 4 && ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0));

/** The optional musical settings of a POST, checked; null when one is malformed. */
function musicSettings(params: URLSearchParams): MusicSettings | null {
  const settings: MusicSettings = {};
  const bpm = params.get('bpm');
  if (bpm !== null) {
    if (!/^\d{2,3}$/.test(bpm) || +bpm < 30 || +bpm > 300) return null;
    settings.bpm = +bpm;
  }
  const key = params.get('key');
  if (key !== null) {
    if (!/^[A-G](#|b)? (major|minor)$/.test(key)) return null;
    settings.keyScale = key;
  }
  const beats = params.get('beats');
  if (beats !== null) {
    if (!['2', '3', '4', '6'].includes(beats)) return null;
    settings.timeSignature = +beats;
  }
  return settings;
}

/** A job that still holds its visitor's one running slot (?3: running since, ?4: submitting since). */
const RUNNING = "((status = 'running' AND created_at > ?3) OR (status = 'submitting' AND created_at > ?4))";

async function usage(db: D1, day: string, visitor: string, now: number, startingMs: number) {
  const row = await db
    .prepare(
      `SELECT
         (SELECT COUNT(*) FROM ai_demo_jobs WHERE day = ?1 AND status != 'rejected') AS total,
         (SELECT COUNT(*) FROM ai_demo_jobs WHERE day = ?1 AND visitor = ?2 AND status != 'rejected') AS mine,
         (SELECT COUNT(*) FROM ai_demo_jobs WHERE day = ?1 AND visitor = ?2) AS attempts,
         (SELECT COUNT(*) FROM ai_demo_jobs WHERE visitor = ?2 AND ${RUNNING}) AS running`,
    )
    .bind(day, visitor, now - GIVE_UP_MS, now - startingMs)
    .first<{ total: number; mine: number; attempts: number; running: number }>();
  return row ?? { total: 0, mine: 0, attempts: 0, running: 0 };
}

/** What the browser may see of a job: never the service's addresses. */
function jobView(job: JobRow, note?: string) {
  const clips: Clip[] = job.results ? JSON.parse(job.results) : [];
  return {
    id: job.id,
    model: job.model,
    status: job.status === 'rejected' || job.status === 'failed' ? 'failed' : job.status === 'done' ? 'done' : 'running',
    stage: job.status === 'submitting' ? 'starting' : (job.stage ?? undefined),
    error: job.error ?? undefined,
    note,
    clips: clips.map((clip, index) => ({ index, seconds: clip.seconds, available: resultHostAllowed(job.provider, clip.url) })),
  };
}

async function createJob(request: Request, env: Env, db: D1, ip: string, now: number, url: URL): Promise<Response> {
  const params = url.searchParams;
  const allowed = new Set(['model', 'bpm', 'key', 'beats']);
  const names = [...params.keys()];
  if (names.some((n) => !allowed.has(n)) || new Set(names).size !== names.length) {
    return json(400, { error: 'Unknown or repeated parameter.' });
  }
  const model = modelById(params.get('model') ?? '');
  if (!model) return json(400, { error: 'Unknown model.' });
  const settings = musicSettings(params);
  if (!settings) return json(400, { error: 'Tempo, key or beats per bar are malformed.' });
  const key = env[KEY_SECRET[model.provider]];
  if (!key) return json(503, { error: `${PROVIDER_NAME[model.provider]} is not set up for this demo yet. Pick another model.` });

  if (!(request.headers.get('Content-Type') ?? '').toLowerCase().startsWith('audio/mpeg')) {
    return json(415, { error: 'Send the MP3 the page renders (audio/mpeg).' });
  }
  const maxBytes = limit(env, 'AI_DEMO_MAX_UPLOAD_BYTES');
  const declared = request.headers.get('Content-Length');
  if (declared === null || !/^\d+$/.test(declared)) return json(411, { error: 'The upload needs a Content-Length.' });
  const tooLarge = () => json(413, { error: `The MP3 is larger than ${Math.floor(maxBytes / 1024 / 1024 * 10) / 10} MB: try a shorter piece.` });
  if (+declared > maxBytes) return tooLarge();
  const mp3 = new Uint8Array(await request.arrayBuffer());
  if (mp3.length > maxBytes) return tooLarge();
  if (!isMp3(mp3)) return json(415, { error: 'That is not an MP3.' });
  // The CPU-heavy base64, before anything is counted (see the header).
  const input = prepare(model, mp3);

  const day = utcDay(now);
  const visitor = await visitorId(env, ip, day);
  const startingMs = startingGiveUpMs(env);
  const perVisitor = limit(env, 'AI_DEMO_VISITOR_PER_DAY');
  const total = limit(env, 'AI_DEMO_TOTAL_PER_DAY');
  const id = crypto.randomUUID();
  // One statement, so two requests at once can't both take the last generation (D1 runs writes one at a time).
  const reserved = await db
    .prepare(
      `INSERT INTO ai_demo_jobs (id, day, visitor, created_at, model, provider, status, polled_at)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, 'submitting', 0
       WHERE (SELECT COUNT(*) FROM ai_demo_jobs WHERE day = ?2 AND status != 'rejected') < ?7
         AND (SELECT COUNT(*) FROM ai_demo_jobs WHERE day = ?2 AND visitor = ?3 AND status != 'rejected') < ?8
         AND (SELECT COUNT(*) FROM ai_demo_jobs WHERE day = ?2 AND visitor = ?3) < ?9
         AND (SELECT COUNT(*) FROM ai_demo_jobs WHERE visitor = ?3
              AND ((status = 'running' AND created_at > ?10) OR (status = 'submitting' AND created_at > ?11))) = 0`,
    )
    .bind(id, day, visitor, now, model.id, model.provider, total, perVisitor, perVisitor * 3, now - GIVE_UP_MS, now - startingMs)
    .run();

  if (!reserved.meta?.changes) {
    const used = await usage(db, day, visitor, now, startingMs);
    const resetsIn = String(Math.ceil((nextMidnight(now) - now) / 1000));
    if (used.running > 0) {
      return json(429, { error: 'One generation at a time: wait for the running one to finish.', limit: 'running' }, { 'Retry-After': '30' });
    }
    if (used.total >= total) {
      return json(429, { error: `Today's ${total} generations for the whole demo are used up. It opens again at midnight UTC.`, limit: 'total' }, { 'Retry-After': resetsIn });
    }
    if (used.mine >= perVisitor) {
      return json(429, { error: `You have used your ${perVisitor} generations for today. More after midnight UTC.`, limit: 'visitor' }, { 'Retry-After': resetsIn });
    }
    return json(429, { error: 'Too many attempts today. More after midnight UTC.', limit: 'attempts' }, { 'Retry-After': resetsIn });
  }


  const clean = cleaner(env);
  let task: string;
  try {
    task = await submit(model, input, settings, { key, timeoutMs: limit(env, 'AI_DEMO_PROVIDER_TIMEOUT_MS'), clean });
  } catch (err) {
    const failure = err instanceof ProviderError ? err : new ProviderError(`${PROVIDER_NAME[model.provider]} could not be reached.`, 'failed');
    // Free only when the service refused explicitly; anything else may have started paid work.
    const counted = failure.kind !== 'rejected';
    const message = clean(failure.message, 300);
    await db
      .prepare('UPDATE ai_demo_jobs SET status = ?2, error = ?3 WHERE id = ?1')
      .bind(id, counted ? 'failed' : 'rejected', message)
      .run();
    console.error(`ai demo: ${model.provider} start ${failure.kind} (job ${id})`);
    return json(failure.kind === 'timeout' ? 504 : 502, { error: message, counted });
  }
  // The service has accepted: from here on the job counts. If recording it fails, the job stays
  // `submitting` (still counted) and ends as failed after STARTING_GIVE_UP_MS.
  try {
    await db
      .prepare("UPDATE ai_demo_jobs SET status = 'running', provider_task = ?2, stage = 'started', polled_at = ?3 WHERE id = ?1")
      .bind(id, task, Date.now())
      .run();
  } catch {
    console.error(`ai demo: ${model.provider} started, but the job could not be recorded (job ${id})`);
    return json(500, { error: 'The service started the generation, but the demo could not record it. It counts against today\'s limits.', counted: true });
  }
  return json(202, { id, status: 'running', model: model.id });
}

async function readJob(id: string, env: Env, db: D1): Promise<Response> {
  const job = await db.prepare('SELECT * FROM ai_demo_jobs WHERE id = ?1').bind(id).first<JobRow>();
  if (!job) return json(404, { error: 'No such generation.' });
  const now = Date.now();
  const clean = cleaner(env);
  if (job.status === 'submitting') {
    if (now - job.created_at <= startingGiveUpMs(env)) return json(200, jobView(job));
    await db
      .prepare("UPDATE ai_demo_jobs SET status = 'failed', error = ?2 WHERE id = ?1 AND status = 'submitting'")
      .bind(job.id, 'The start of this generation was never confirmed; the demo gave up. It counts against today\'s limits.')
      .run();
    return json(200, jobView({ ...job, status: 'failed', error: 'The start of this generation was never confirmed; the demo gave up. It counts against today\'s limits.' }));
  }
  if (job.status !== 'running' || now - job.polled_at < POLL_EVERY_MS || !job.provider_task) return json(200, jobView(job));

  // Claim this poll, so two tabs (or two testers) asking at once still make one request to the service.
  const claimed = await db
    .prepare('UPDATE ai_demo_jobs SET polled_at = ?2 WHERE id = ?1 AND polled_at = ?3')
    .bind(job.id, now, job.polled_at)
    .run();
  if (!claimed.meta?.changes) return json(200, jobView(job));
  job.polled_at = now;

  const finish = async (status: JobRow['status'], fields: { stage?: string; results?: string; error?: string }) => {
    Object.assign(job, { status, ...fields });
    await db
      .prepare('UPDATE ai_demo_jobs SET status = ?2, stage = ?3, results = ?4, error = ?5 WHERE id = ?1')
      .bind(job.id, status, job.stage, job.results, job.error)
      .run();
  };

  if (now - job.created_at > GIVE_UP_MS) {
    await finish('failed', { error: `${PROVIDER_NAME[job.provider]} had not finished after ${GIVE_UP_MS / 60_000} minutes; the demo gave up.` });
    return json(200, jobView(job));
  }
  const key = env[KEY_SECRET[job.provider]];
  if (!key) {
    await finish('failed', { error: `${PROVIDER_NAME[job.provider]} is no longer set up for this demo.` });
    return json(200, jobView(job));
  }
  try {
    const result = await poll(job.provider, job.provider_task, { key, timeoutMs: Math.min(POLL_TIMEOUT_MS, limit(env, 'AI_DEMO_PROVIDER_TIMEOUT_MS')), clean });
    if (result.status === 'done') await finish('done', { stage: 'done', results: JSON.stringify(result.clips) });
    else if (result.status === 'failed') await finish('failed', { error: clean(result.error, 300) });
    else if (clean(result.stage, 40) !== job.stage) await finish('running', { stage: clean(result.stage, 40) });
    return json(200, jobView(job));
  } catch (err) {
    // One unanswered poll doesn't fail the job: the next poll asks again.
    const message = err instanceof ProviderError ? clean(err.message, 300) : 'The service could not be asked.';
    console.error(`ai demo: ${job.provider} poll ${err instanceof ProviderError ? err.kind : 'error'} (job ${job.id})`);
    return json(200, jobView(job, `${message} Asking again shortly.`));
  }
}

/** Fetches a clip from an allowed host (following at most two redirects, each to an allowed host) and streams it. */
async function readAudio(id: string, index: number, db: D1): Promise<Response> {
  const job = await db.prepare('SELECT * FROM ai_demo_jobs WHERE id = ?1').bind(id).first<JobRow>();
  if (!job || job.status !== 'done' || !job.results) return json(404, { error: 'No finished generation here.' });
  const clips: Clip[] = JSON.parse(job.results);
  const clip = clips[index];
  if (!clip) return json(404, { error: 'No such take.' });
  const name = PROVIDER_NAME[job.provider];
  const refuse = (where: string) => json(502, { error: `${name} put the audio on ${where}, which this demo does not fetch from.` });
  const hostOf = (u: string) => {
    try {
      return new URL(u).host;
    } catch {
      return 'an unusable address';
    }
  };

  let target = clip.url;
  let res: Response | undefined;
  for (let hop = 0; hop < 3; hop++) {
    if (!resultHostAllowed(job.provider, target)) return refuse(hostOf(target));
    try {
      res = await fetch(target, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });
    } catch (err) {
      const timedOut = err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      console.error(`ai demo: ${job.provider} download ${timedOut ? 'timeout' : 'failed'} (job ${job.id})`);
      return json(timedOut ? 504 : 502, { error: `${name}'s file server ${timedOut ? 'did not answer in time' : 'could not be reached'}.` });
    }
    const location = res.headers.get('Location');
    if (res.status >= 300 && res.status < 400 && location) {
      target = new URL(location, target).href;
      res = undefined;
      continue;
    }
    break;
  }
  if (!res) return json(502, { error: `${name}'s file server redirected too often.` });
  if (!res.ok || !res.body) return json(502, { error: `${name}'s file server answered HTTP ${res.status}.` });
  const type = (res.headers.get('Content-Type') ?? '').toLowerCase();
  if (type && !/^(audio\/|application\/octet-stream|binary\/octet-stream)/.test(type)) {
    return json(502, { error: `${name}'s file server sent something other than audio.` });
  }
  const length = Number(res.headers.get('Content-Length') ?? '0');
  if (length > MAX_RESULT_BYTES) return json(502, { error: `The audio is larger than ${MAX_RESULT_BYTES / 1024 / 1024} MB.` });

  let seen = 0;
  const capped = res.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        seen += chunk.byteLength;
        if (seen > MAX_RESULT_BYTES) controller.error(new Error('result too large'));
        else controller.enqueue(chunk);
      },
    }),
  );
  return new Response(capped, {
    status: 200,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'audio/mpeg',
      'Content-Disposition': `inline; filename="ai-accompaniment-take-${index + 1}.mp3"`,
      ...(length ? { 'Content-Length': String(length) } : {}),
    },
  });
}

async function api(rest: string, request: Request, env: Env, db: D1, ip: string, now: number, url: URL): Promise<Response> {
  const method = request.method;
  const only = (allow: string) => json(405, { error: `Use ${allow}.` }, { Allow: allow });
  const routes: [RegExp, string][] = [
    [/^limits$/, 'GET'],
    [/^jobs$/, 'POST'],
    [/^jobs\/[0-9a-f-]{36}$/, 'GET'],
    [/^jobs\/[0-9a-f-]{36}\/audio\/[0-9]$/, 'GET'],
  ];
  const known = routes.find(([pattern]) => pattern.test(rest));
  if (!known) return json(404, { error: 'No such address in this demo.' });
  if (method !== known[1]) return only(known[1]);
  if (!sameOrigin(request, url)) return json(403, { error: 'Only the demo page itself may call this.' });
  if (method === 'GET' && url.search && rest !== 'jobs') return json(400, { error: 'No parameters here.' });

  if (rest === 'limits') {
    // Housekeeping on each page load (the page asks for its limits once): nothing older than a week stays.
    await db.prepare('DELETE FROM ai_demo_jobs WHERE created_at < ?1').bind(now - KEEP_MS).run();
    await db.prepare('DELETE FROM ai_demo_login_failures WHERE hour < ?1').bind(utcHour(now - KEEP_MS)).run();
    const day = utcDay(now);
    const used = await usage(db, day, await visitorId(env, ip, day), now, startingGiveUpMs(env));
    return json(200, {
      visitor: { used: used.mine, limit: limit(env, 'AI_DEMO_VISITOR_PER_DAY') },
      total: { used: used.total, limit: limit(env, 'AI_DEMO_TOTAL_PER_DAY') },
      running: used.running > 0,
      resetsAt: new Date(nextMidnight(now)).toISOString(),
    });
  }
  if (rest === 'jobs') return createJob(request, env, db, ip, now, url);
  const [, id, , n] = rest.split('/');
  return n === undefined ? readJob(id, env, db) : readAudio(id, Number(n), db);
}

/**
 * The site's ordinary 404 page, as the build serves it for any address it doesn't have: what every
 * address here answers while the demo is switched off. A fixed address the build never has, asked
 * with GET (HEAD for HEAD) and none of the request's headers, so neither the address asked for,
 * its method nor its credentials change the answer.
 */
const OFF_PATH = '/no-such-page/';
function notThere(request: Request, env: Env): Promise<Response> {
  const method = request.method === 'HEAD' ? 'HEAD' : 'GET';
  return env.ASSETS.fetch(new Request(new URL(OFF_PATH, request.url), { method }));
}

export const aiAccompanimentRoute: Route = {
  // Everything that could name the demo's files, however it is spelled: over-matching is safe.
  match: (url) => normalizedPath(url).startsWith(PREFIX),
  async handle(request: Request, env: Env): Promise<Response> {
    // Switched off (AI_DEMO is not exactly "on"): the site's 404, before anything else, so no
    // secret, login, database or service is ever touched and nothing hints that the demo exists.
    if (env.AI_DEMO !== 'on') return notThere(request, env);
    // HTTPS before anything else, so credentials are never asked for over plain http.
    const url = new URL(request.url);
    if (url.protocol !== 'https:' && !isLocal(url.hostname)) {
      if (request.method === 'GET' || request.method === 'HEAD') {
        // (workerd's URL ignores a protocol change, so the address is built by hand)
        return new Response(null, { status: 308, headers: { ...BASE_HEADERS, Location: `https://${url.host}${url.pathname}${url.search}` } });
      }
      return text(403, 'Use https://.');
    }
    const missing = (['AI_DEMO_USER', 'AI_DEMO_PASSWORD'] as const).filter((name) => !env[name]);
    if (missing.length || !env.DB) {
      console.error(`ai demo closed: ${[...missing, ...(env.DB ? [] : ['DB'])].join(' and ')} not set`);
      return text(503, 'The AI accompaniment demo is closed.');
    }
    const db = env.DB as unknown as D1;
    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    const now = Date.now();

    const denied = await checkLogin(request, env, db, ip, now);
    if (denied) return denied;

    const path = normalizedPath(url);
    if (path.startsWith(API_PREFIX)) return api(path.slice(API_PREFIX.length), request, env, db, ip, now, url);
    if (path === `${PREFIX}/api`) return json(404, { error: 'No such address in this demo.' });
    if (request.method !== 'GET' && request.method !== 'HEAD') return text(405, 'Use GET.', { Allow: 'GET, HEAD' });

    // The page and its files, from the build, never cached anywhere.
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [name, value] of Object.entries(BASE_HEADERS)) out.headers.set(name, value);
    out.headers.delete('ETag');
    out.headers.delete('Last-Modified');
    return out;
  },
};
