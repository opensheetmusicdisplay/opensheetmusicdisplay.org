/**
 * POST /api/contact: the custom development form (/custom-development/#contact, thanks at
 * /custom-development/sent/), handled by the kit's contact Worker: Turnstile, a per-IP rate
 * limit, every lead in D1 (DB). The kit gets no mail key, so it stores and doesn't mail; once it
 * has taken a lead, this route mails the same record through Postmark (worker/mail.ts) to
 * CONTACT_TO, as the kit's own mail would have read, and marks the row mail_sent 1.
 *
 * Stored leads don't stay: the Worker's hourly cron (worker/index.ts) runs the kit's
 * `contactCleanup`, exported here. It removes the IP address from leads older than a day (the rate
 * limit looks back only 10 minutes) and deletes leads older than 30 days, as on phonicscore.com:
 * the kit's defaults, and the periods /privacy-policy/ states. One
 * `contact-cleanup:` line per run, with counts only. The mail in the support mailbox stays.
 *
 * One rule: the route checks exactly what the kit reads. It reads the body once, turns it into
 * one record of the form's fields (`readLead`), makes every decision on that record, and hands the
 * kit a new body built from the same record and nothing else. So no field can look one way to the
 * route and another way to the kit:
 * - only the form's own fields are kept; any other field is dropped;
 * - a field sent twice makes the whole post invalid (?error=1), as the form never does that;
 * - a field that is not text (a file part of a multipart body) counts as empty;
 * - values are trimmed, and the message's line breaks become LF, before any check.
 *
 * It fails closed, before the kit's handler runs:
 * - Until TURNSTILE_SECRET_KEY and POSTMARK_SERVER_TOKEN are both set, and the DB binding is
 *   there, a POST gets a plain 503 that names the address to write to instead. Without the first
 *   the kit would skip the spam check; without the second it would keep a lead in D1 that nobody
 *   is mailed about; without the database there is no lead to mail.
 * - A body over MAX_BODY (131,072) bytes gets a 413, without being parsed or read past the
 *   limit: the largest legitimate form, every field at its limit in 3-byte characters (9 bytes
 *   each URL-encoded), is about 65 KB.
 * - Without a Turnstile token it goes back with ?error=turnstile. The kit asks Turnstile only
 *   when the token is there, so leaving the field out would skip the check.
 * - The honeypot (the form's `hp_field`, or the kit's `company`) filled: the visitor sees the
 *   thank-you page, nothing is kept, and the Worker logs "honeypot filled" (no personal data).
 *   The form's field has a name autofill doesn't know, so a real visitor's browser can't fill it.
 * - An email address with a space, a line break, a control character (U+0000 to U+001F, U+007F
 *   to U+009F), U+2028, U+2029 or one of , < > " ( ) ; : [ ] \ goes back with ?error=1, Turnstile
 *   unasked: it is the mail's Reply-To, and must stay one plain address.
 * - A field over its limit (LIMITS) goes back with ?error=1, Turnstile unasked. The message is
 *   checked twice: as typed (at most 5,000 characters, the textarea's maxlength) and as stored,
 *   with the optional fields folded in (at most MAX_STORED characters).
 * In each case nothing is stored or sent. Other methods get the kit's 405.
 *
 * The kit takes a fixed list of fields. The form sends more, optional, and the route folds them
 * into the message, under the visitor's text, so they reach the mail and the D1 row:
 *   projectType, timeline   a value from the lists in src/i18n/en/custom-development.ts, written
 *                           as its English label; any other value is dropped
 *   utm_source, utm_medium, utm_campaign, utm_term, utm_content
 *                           the page's UTM tags ("Came from"): control, zero-width and
 *                           bidirectional formatting characters removed, each cut to 100
 * An empty message stays empty, so the kit still answers ?error=1.
 *
 * What the route answers, for the form page's error states:
 *   405                                              not a POST (Allow: POST)
 *   503 text/plain                                   a secret is missing
 *   413 text/plain                                   the body is over 131,072 bytes
 *   400 text/plain                                   the body is no form
 *   303 /custom-development/?error=1                 a field sent twice
 *   303 /custom-development/?error=turnstile         no Turnstile token (or not text)
 *   303 /custom-development/sent/                    honeypot filled: nothing kept, logged
 *   303 /custom-development/?error=1                 a field over its limit, or an email
 *                                                    address that isn't one plain address
 *   303 /custom-development/?error=1                 a field missing, no valid email, or
 *                                                    Turnstile said no (kit)
 *   303 /custom-development/?error=mismatch          the two emails differ (kit)
 *   303 /custom-development/?error=rate              5 leads from one IP in 10 minutes (kit)
 *   500 text/plain                                   neither stored nor mailed (kit)
 *   303 /custom-development/sent/                    taken: stored (kit), and mailed unless
 *                                                    Postmark failed or didn't answer (then
 *                                                    mail_sent stays 0 in D1, one error line)
 * The mail goes out only after the kit stored the lead: when the D1 insert fails, the visitor gets
 * the kit's 500 and nothing is mailed, so a lead is never taken without a stored copy.
 * The addresses are the form's language's (localizePath): English until the page is translated.
 */
import { contactCleanup, createContactWorker, type ContactEnv } from '@phonicscore/astro-kit/worker/contact.ts';
import { locales, localizePath, type Locale } from '../../src/i18n/locales';
import page from '../../src/i18n/en/custom-development';
import { headerValue, sendMail } from '../mail';
import type { Env, Route } from '../env';

const ENDPOINT = '/api/contact';
const FORM = '/custom-development/';
const SENT = '/custom-development/sent/';
const SUPPORT = 'support@opensheetmusicdisplay.org';

/** The largest body the route reads, in bytes. */
export const MAX_BODY = 131_072;
/** The message as typed, in characters (the textarea's maxlength; a line break is one). */
export const MAX_MESSAGE = 5000;
/** The message as stored and mailed, with the optional fields folded in. */
export const MAX_STORED = 6000;
/** Every other field, in characters. */
export const LIMITS = {
  locale: 10,
  firstName: 200,
  lastName: 200,
  email: 254,
  confirmEmail: 254,
  'cf-turnstile-response': 2048,
  projectType: 40,
  timeline: 40,
} as const;
const UTM_MAX = 100;
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
/** The form's honeypot, and the kit's name for it (still read, never sent by the form). */
const HONEYPOTS = ['hp_field', 'company'] as const;
const FIELDS = [...Object.keys(LIMITS), 'message', ...UTM, ...HONEYPOTS];

const formPath = (locale: string) => localizePath(FORM, locale as Locale);
const sentPath = (locale: string) => localizePath(SENT, locale as Locale);

const FROM = 'opensheetmusicdisplay.org <noreply@phonicscore.com>';

const contact = createContactWorker({
  endpoint: ENDPOINT,
  locales: [...locales],
  paths: (locale) => ({ form: formPath(locale), sent: sentPath(locale) }),
  defaultTo: SUPPORT,
  defaultFrom: FROM,
});

/**
 * For the Worker's hourly cron (worker/index.ts): the IP address leaves stored leads after a day,
 * the leads go after 30 days (the kit's defaults, as /privacy-policy/ says). It never throws.
 */
export { contactCleanup };

const labels = (options: readonly { value: string; label: string }[]) =>
  new Map(options.map((o) => [o.value, o.label]));
const projectTypes = labels(page.form.projectTypes);
const timelines = labels(page.form.timelines);

type Lead = Record<string, string>;

/** What the form needs before it takes a lead. */
function missingSecrets(env: Env): string[] {
  const gone: string[] = (['TURNSTILE_SECRET_KEY', 'POSTMARK_SERVER_TOKEN'] as const).filter((name) => !env[name]);
  if (!env.DB) gone.push('DB');
  return gone;
}

/**
 * The kit's environment: only what it needs to check and store a lead, and no mail key, so the
 * kit stores the lead and leaves the mail to this route.
 */
const kitEnv = (env: Env): ContactEnv => ({
  ASSETS: env.ASSETS,
  DB: env.DB,
  TURNSTILE_SECRET_KEY: env.TURNSTILE_SECRET_KEY,
  CONTACT_TO: env.CONTACT_TO,
  CONTACT_FROM: env.CONTACT_FROM,
});

/**
 * Characters that would turn an address into two, or into a display name, in Reply-To, and every
 * character worker/mail.ts would turn into a space there (controls, NEL, line and paragraph
 * separators): such an address is refused, never cleaned into another one.
 */
const ADDRESS_BREAKERS = /[\s,<>"();:[\]\\\u0000-\u001f\u007f-\u009f\u2028\u2029]/;

/**
 * The mail about a lead, as the kit's own mail reads (its worker/contact.ts, sendEmail): the
 * subject with the name, the language in brackets, name, email and the message as stored,
 * Reply-To the visitor. The name goes into the subject on one line (worker/mail.ts).
 */
export function leadMail(env: Env, lead: Lead, message: string) {
  const name = headerValue(`${lead.firstName} ${lead.lastName}`);
  const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
  return {
    from: env.CONTACT_FROM || FROM,
    to: env.CONTACT_TO || SUPPORT,
    replyTo: lead.email,
    subject: `Contact form: ${name}`,
    text: `New contact form submission (${lead.locale}).\n\nName: ${name}\nEmail: ${lead.email}\n\nMessage:\n${message}\n`,
    html:
      `<p>New contact form submission (${esc(lead.locale)}).</p>` +
      `<p><strong>Name:</strong> ${esc(name)}<br>` +
      `<strong>Email:</strong> ${esc(lead.email)}</p>` +
      `<p><strong>Message:</strong></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
  };
}

/** After the kit took the lead: mail it, and mark its row when Postmark took the mail. */
async function mailLead(request: Request, env: Env, lead: Lead): Promise<void> {
  const message = storedMessage(lead);
  if (!(await sendMail(env, leadMail(env, lead, message), 'contact form'))) return;
  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  try {
    // The kit doesn't say which row it wrote: the newest unmailed one with this lead's values.
    await env.DB!.prepare(
      `UPDATE contact_submissions SET mail_sent = 1 WHERE id = (SELECT MAX(id) FROM contact_submissions WHERE mail_sent = 0 AND email = ?1 AND message = ?2 AND locale = ?3 AND ip = ?4)`,
    )
      .bind(lead.email, message, lead.locale, ip)
      .run();
  } catch (e) {
    console.error('contact form: marking the lead as mailed failed', e);
  }
}

/** The body, read once, at most MAX_BODY bytes; null when it is larger. */
async function readBody(request: Request): Promise<ArrayBuffer | null> {
  const declared = Number(request.headers.get('Content-Length') ?? '0');
  if (declared > MAX_BODY) return null;
  if (!request.body) return new ArrayBuffer(0);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    body.set(chunk, at);
    at += chunk.byteLength;
  }
  return body.buffer;
}

/**
 * The form's fields as one record: only known names, trimmed, a non-text value as empty, the
 * message with LF line breaks. `duplicate` when a known field came more than once; undefined
 * when the body is no form.
 */
async function readLead(request: Request, body: ArrayBuffer): Promise<{ lead: Lead; duplicate: boolean } | undefined> {
  let form: FormData;
  try {
    form = await new Request(request.url, { method: 'POST', headers: request.headers, body }).formData();
  } catch {
    return undefined;
  }
  const lead: Lead = {};
  let duplicate = false;
  for (const name of FIELDS) {
    const values = form.getAll(name);
    if (values.length > 1) duplicate = true;
    const value = values[0];
    lead[name] = typeof value === 'string' ? value.trim() : '';
  }
  lead.message = lead.message.replace(/\r\n?/g, '\n');
  return { lead, duplicate };
}

/** A UTM value as it goes into the mail: one line, no invisible or direction characters, at most UTM_MAX long. */
export const cleanUtm = (value: string) =>
  value
    .replace(/[\u0000-\u001f\u007f-\u009f]+/g, ' ')
    .replace(/[­؜​-‏‪-‮⁠-⁩﻿]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, UTM_MAX);

/** The lines the route adds under the visitor's message; empty when the form sent none. */
export function extraLines(lead: Lead): string[] {
  const lines: string[] = [];
  const type = projectTypes.get(lead.projectType);
  if (type) lines.push(`Project type: ${type}`);
  const when = timelines.get(lead.timeline);
  if (when) lines.push(`Timeline: ${when}`);
  const utm = UTM.map((name) => [name, cleanUtm(lead[name])]).filter(([, v]) => v);
  if (utm.length) lines.push(`Came from: ${utm.map(([k, v]) => `${k}=${v}`).join(', ')}`);
  return lines;
}

/** The message as the kit will store and mail it. */
function storedMessage(lead: Lead): string {
  const lines = extraLines(lead);
  return lead.message && lines.length ? `${lead.message}\n\n--\n${lines.join('\n')}` : lead.message;
}

/** The kit's body, built from the record and nothing else. */
function kitRequest(request: Request, lead: Lead): Request {
  const body = new URLSearchParams({
    locale: lead.locale,
    firstName: lead.firstName,
    lastName: lead.lastName,
    email: lead.email,
    confirmEmail: lead.confirmEmail,
    message: storedMessage(lead),
    company: '',
    'cf-turnstile-response': lead['cf-turnstile-response'],
  });
  const headers = new Headers(request.headers);
  headers.set('Content-Type', 'application/x-www-form-urlencoded');
  headers.delete('Content-Length');
  headers.delete('Transfer-Encoding');
  return new Request(request.url, { method: 'POST', headers, body: body.toString() });
}

/** The first field over its limit, if any. */
function overLimit(lead: Lead): string | undefined {
  for (const [name, max] of Object.entries(LIMITS)) if (lead[name].length > max) return name;
  if (lead.message.length > MAX_MESSAGE) return 'message';
  if (storedMessage(lead).length > MAX_STORED) return 'message';
  return undefined;
}

const plain = (status: number, text: string, extra: Record<string, string> = {}) =>
  new Response(`${text}\n`, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...extra } });
const seeOther = (location: string) => new Response(null, { status: 303, headers: { Location: location } });

export const contactRoute: Route = {
  match: (url) => url.pathname === ENDPOINT,
  async handle(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') return contact.fetch(request, env);
    const missing = missingSecrets(env);
    if (missing.length) {
      console.error(`contact form closed: ${missing.join(' and ')} not set`);
      return plain(503, `The contact form is not open yet. Please write to ${SUPPORT}.`, { 'Cache-Control': 'no-store' });
    }
    const body = await readBody(request);
    if (!body) return plain(413, `The message is too large. Please write to ${SUPPORT}.`);
    const read = await readLead(request, body);
    if (!read) return plain(400, 'Bad Request');
    const { lead, duplicate } = read;
    if (!(locales as readonly string[]).includes(lead.locale)) lead.locale = locales[0];
    const back = (error: string) => seeOther(`${formPath(lead.locale)}?error=${error}`);

    if (duplicate) return back('1');
    if (!lead['cf-turnstile-response']) return back('turnstile');
    if (HONEYPOTS.some((name) => lead[name])) {
      console.warn('contact form: honeypot filled, lead dropped');
      return seeOther(sentPath(lead.locale));
    }
    if (overLimit(lead)) return back('1');
    if (ADDRESS_BREAKERS.test(lead.email)) return back('1');
    const res = await contact.fetch(kitRequest(request, lead), kitEnv(env));
    // The kit took the lead (stored it) only when it sends the visitor to the thank-you page: the
    // honeypot, its other way there, never reaches it from this route.
    if (res.status === 303 && res.headers.get('Location') === sentPath(lead.locale)) await mailLead(request, env, lead);
    return res;
  },
};
