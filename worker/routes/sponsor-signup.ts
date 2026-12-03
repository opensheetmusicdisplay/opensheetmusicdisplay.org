/**
 * POST /api/sponsor-signup: the sponsor sign-up (/github-sponsor-sign-up/, thanks at
 * /github-sponsor-sign-up/sent/). A new sponsor leaves their GitHub name, Discord name (optional)
 * and email, so we can add them to the sponsors' repository and the Discord channel. Every
 * sign-up is stored in D1 (DB, table sponsor_signups, worker/sponsor-signups.sql) and mailed
 * through Postmark (worker/mail.ts) to support@opensheetmusicdisplay.org, with the sponsor's
 * address as Reply-To.
 *
 * The same guards as the contact form (worker/routes/contact.ts), and it fails closed the same
 * way: until TURNSTILE_SECRET_KEY, POSTMARK_SERVER_TOKEN and the DB binding are all there, a POST
 * gets a plain 503 that names the address to write to; a POST without a Turnstile token goes back
 * to the form. In both cases nothing is stored or sent.
 *
 * What the route answers, for the form page's error states (?error=… is read there):
 *   405                                                not a POST (Allow: POST)
 *   503 text/plain                                     a secret or the database is missing
 *   400 text/plain                                     the body is no form
 *   303 /github-sponsor-sign-up/?error=turnstile       no Turnstile token, or Turnstile said no
 *   303 /github-sponsor-sign-up/sent/                  honeypot filled: nothing kept, one log line
 *   303 /github-sponsor-sign-up/?error=github          no GitHub name, or not a possible one
 *   303 /github-sponsor-sign-up/?error=email           no valid email address (also: one with
 *                                                      , < > " ( ) ; : [ ] \ or over 254 characters)
 *   303 /github-sponsor-sign-up/?error=discord         a Discord name longer than 37 characters
 *                                                      or with line breaks
 *   303 /github-sponsor-sign-up/?error=rate            5 sign-ups from one IP in 10 minutes
 *   500 text/plain                                     neither stored nor mailed
 *   303 /github-sponsor-sign-up/sent/                  taken: stored, and mailed unless Postmark
 *                                                      failed or didn't answer (then mail_sent 0
 *                                                      in D1, one error line)
 *
 * A field sent as a file part (multipart with a filename) counts as empty, like a missing one.
 *
 * The form sends its language (`locale`, a hidden field); the addresses above are that language's
 * where it has the two pages (localizePath, from the files on disk: src/i18n/pages.mjs), so a
 * visitor on /de/github-sponsor-sign-up/ gets /de/github-sponsor-sign-up/sent/ or its own form back.
 * Without the field, or with one the site doesn't know, they are the English ones. The plain-text
 * answers (503, 400, 500) stay English.
 *
 * Stored per sign-up: github, discord, email, ip, created_at, mail_sent. The IP serves only the
 * rate limit, which looks back 10 minutes. Every request that gets past Turnstile, and so reaches
 * the database, first clears the IP of every row older than 10 minutes: also when that request is
 * then rate-limited or fails. The Worker's hourly cron (worker/index.ts) runs
 * `sponsorSignupCleanup` below: it clears those IPs too, so none outlasts the next run, and it
 * deletes sign-ups older than 30 days, as the contact form's leads go. One
 * `sponsor-cleanup:` line per run, with counts only. The mail in the support mailbox stays.
 */
import { sendMail } from '../mail';
import type { Env, Route } from '../env';
import { isLocale, localizePath, defaultLocale } from '../../src/i18n/locales';

const ENDPOINT = '/api/sponsor-signup';
const FORM = '/github-sponsor-sign-up/';
const SENT = '/github-sponsor-sign-up/sent/';
const SUPPORT = 'support@opensheetmusicdisplay.org';
const FROM = 'opensheetmusicdisplay.org <noreply@phonicscore.com>';
const RATE_MINUTES = 10;
const RATE_WINDOW = `-${RATE_MINUTES} minutes`;
const RATE_MAX = 5;
/** How long a sign-up stays in D1 (the hourly cron deletes older ones). */
const KEEP_DAYS = 30;

/**
 * An address with nothing a mail header could read as a second address or a display name, and
 * none of the characters worker/mail.ts would turn into a space (controls, NEL, U+2028, U+2029).
 */
const PART = String.raw`[^\s@,<>"();:[\]\\\u0000-\u001f\u007f-\u009f\u2028\u2029]+`;
const EMAIL = new RegExp(`^${PART}@${PART}\\.${PART}$`);
/** The honeypot: a name and label no browser's autofill knows. */
const HONEYPOT = 'osmd_hp_leave_empty';
/** GitHub's rule for user and organization names: 1 to 39 letters, digits, single inner hyphens. */
const GITHUB = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;

const seeOther = (location: string) => new Response(null, { status: 303, headers: { Location: location } });
const text = (status: number, body: string) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

/** What the form needs before it takes a sign-up. */
function missing(env: Env): string[] {
  const gone: string[] = (['TURNSTILE_SECRET_KEY', 'POSTMARK_SERVER_TOKEN'] as const).filter((name) => !env[name]);
  if (!env.DB) gone.push('DB');
  return gone;
}

/** "@name", "github.com/name" and "https://github.com/name/" all mean "name". */
function githubName(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^(www\.)?github\.com\//i, '')
    .replace(/^@/, '')
    .replace(/\/+$/, '');
}

/** The rows a D1 statement changed, from its result's `meta` (0 when D1 gives none). */
function changedRows(result: unknown): number {
  const n = (result as { meta?: { changes?: unknown } } | null)?.meta?.changes;
  return typeof n === 'number' ? n : 0;
}

/** Clears the IP of rows older than the rate-limit window; how many rows changed. Throws when D1 does. */
async function clearOldIps(db: NonNullable<Env['DB']>): Promise<number> {
  const result = await db
    .prepare(`UPDATE sponsor_signups SET ip = NULL WHERE ip IS NOT NULL AND created_at <= datetime('now', ?1)`)
    .bind(RATE_WINDOW)
    .run();
  return changedRows(result);
}

/** Before a request uses the database: the IPs of rows older than the rate-limit window go. */
async function clearOld(db: NonNullable<Env['DB']>): Promise<void> {
  try {
    await clearOldIps(db);
  } catch (e) {
    console.error('sponsor sign-up: clearing old IPs failed', e);
  }
}

/**
 * For the Worker's hourly cron (worker/index.ts): clears the IP of sign-ups older than the
 * rate-limit window and deletes sign-ups older than KEEP_DAYS, as /privacy-policy/ says. Each
 * step runs even if the other fails; one `sponsor-cleanup:` line per run with the counts, never
 * an address. It never throws.
 */
export async function sponsorSignupCleanup(env: Pick<Env, 'DB'>): Promise<void> {
  const db = env.DB;
  if (!db) {
    console.log('sponsor-cleanup: no DB binding, nothing stored');
    return;
  }
  const parts: string[] = [];
  try {
    parts.push(`${await clearOldIps(db)} IP addresses removed (older than ${RATE_MINUTES} minutes)`);
  } catch (e) {
    console.error('sponsor-cleanup: removing IP addresses failed', e);
    parts.push('removing IP addresses failed');
  }
  try {
    const result = await db.prepare(`DELETE FROM sponsor_signups WHERE created_at <= datetime('now', ?1)`).bind(`-${KEEP_DAYS} days`).run();
    parts.push(`${changedRows(result)} sign-ups deleted (older than ${KEEP_DAYS} days)`);
  } catch (e) {
    console.error('sponsor-cleanup: deleting sign-ups failed', e);
    parts.push('deleting sign-ups failed');
  }
  console.log(`sponsor-cleanup: ${parts.join('; ')}`);
}

async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (e) {
    console.error('sponsor sign-up: turnstile verify failed', e);
    return false;
  }
}

interface SignUp {
  github: string;
  discord: string;
  email: string;
}

function signUpMail(env: Env, s: SignUp) {
  const profile = `https://github.com/${s.github}`;
  const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const lines = [
    'New sponsor sign-up on opensheetmusicdisplay.org.',
    '',
    `GitHub:  ${s.github} (${profile})`,
    `Discord: ${s.discord || '(none given)'}`,
    `Email:   ${s.email}`,
    '',
    'Check the sponsorship on GitHub, then add them to osmd-extended and the sponsor channel on Discord.',
  ];
  const html =
    `<p>New sponsor sign-up on opensheetmusicdisplay.org.</p>` +
    `<p><strong>GitHub:</strong> <a href="${esc(profile)}">${esc(s.github)}</a><br>` +
    `<strong>Discord:</strong> ${s.discord ? esc(s.discord) : '(none given)'}<br>` +
    `<strong>Email:</strong> ${esc(s.email)}</p>` +
    `<p>Check the sponsorship on GitHub, then add them to osmd-extended and the sponsor channel on Discord.</p>`;
  return {
    from: env.CONTACT_FROM || FROM,
    to: SUPPORT,
    replyTo: s.email,
    subject: `Sponsor sign-up: ${s.github}`,
    text: `${lines.join('\n')}\n`,
    html,
  };
}

async function handle(request: Request, env: Env): Promise<Response> {
  const gone = missing(env);
  if (gone.length) {
    console.error(`sponsor sign-up closed: ${gone.join(' and ')} not set`);
    return text(503, `The sponsor sign-up is not open yet. Please write to ${SUPPORT} with your GitHub name.\n`);
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return text(400, 'Bad Request\n');
  }
  // Strings only: a file part would read as "[object File]".
  const get = (k: string) => {
    const value = form.get(k);
    return typeof value === 'string' ? value.trim() : '';
  };

  const sentLocale = get('locale');
  const locale = isLocale(sentLocale) ? sentLocale : defaultLocale;
  const formHere = localizePath(FORM, locale);
  const sentHere = localizePath(SENT, locale);

  const token = get('cf-turnstile-response');
  if (!token) return seeOther(`${formHere}?error=turnstile`);
  // Honeypot: a filled hidden field means a bot. Pretend success, do nothing.
  if (get(HONEYPOT)) {
    console.log('sponsor sign-up: honeypot filled, dropped');
    return seeOther(sentHere);
  }

  const github = githubName(get('github'));
  const discord = get('discord').replace(/^@/, '');
  const email = get('email');
  if (!GITHUB.test(github)) return seeOther(`${formHere}?error=github`);
  if (!EMAIL.test(email) || email.length > 254) return seeOther(`${formHere}?error=email`);
  if (discord.length > 37 || /[\r\n]/.test(discord)) return seeOther(`${formHere}?error=discord`);

  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (!(await verifyTurnstile(env.TURNSTILE_SECRET_KEY!, token, ip))) return seeOther(`${formHere}?error=turnstile`);

  const db = env.DB!;
  await clearOld(db);
  if (ip) {
    try {
      const row = await db
        .prepare(`SELECT COUNT(*) AS n FROM sponsor_signups WHERE ip = ?1 AND created_at > datetime('now', ?2)`)
        .bind(ip, RATE_WINDOW)
        .first<{ n: number }>();
      if (row && Number(row.n) >= RATE_MAX) return seeOther(`${formHere}?error=rate`);
    } catch (e) {
      console.error('sponsor sign-up: rate-limit check failed', e);
    }
  }

  // Mail first (best effort), then always store with the outcome, so D1 keeps the sign-up even
  // when Postmark fails or doesn't answer.
  const signUp = { github, discord, email };
  const mailSent = await sendMail(env, signUpMail(env, signUp), 'sponsor sign-up');
  try {
    await db
      .prepare(`INSERT INTO sponsor_signups (github, discord, email, ip, mail_sent) VALUES (?1, ?2, ?3, ?4, ?5)`)
      .bind(github, discord, email, ip || null, mailSent ? 1 : 0)
      .run();
  } catch (e) {
    console.error('sponsor sign-up: D1 insert failed', e);
    if (!mailSent) return text(500, `We could not take your sign-up. Please write to ${SUPPORT}.\n`);
  }
  return seeOther(sentHere);
}

export const sponsorSignupRoute: Route = {
  match: (url) => url.pathname === ENDPOINT,
  async handle(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
    return handle(request, env);
  },
};
