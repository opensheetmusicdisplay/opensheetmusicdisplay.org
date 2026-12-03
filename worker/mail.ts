/**
 * Mail through Postmark's Email API, for both forms (worker/routes/contact.ts and
 * worker/routes/sponsor-signup.ts): one POST to https://api.postmarkapp.com/email with the server
 * token in the X-Postmark-Server-Token header and the message as JSON.
 * https://postmarkapp.com/developer/api/email-api
 *
 * Postmark answers 200 with ErrorCode 0 when it took the mail; anything else (401 for a wrong
 * token, 422 for a refused message, 429, 500, 503) has a JSON body with ErrorCode and Message.
 * https://postmarkapp.com/developer/api/overview
 * Redirects are not followed (a 3xx is a failure). Every failure, no answer within the time limit
 * included, is one error line in the log and
 * `false` for the caller, which keeps the stored lead and still thanks the visitor. The token is
 * never logged: it goes into its header and nowhere else.
 *
 * What it reads from the Worker's environment:
 *   POSTMARK_SERVER_TOKEN     secret: the token of the Postmark server that sends
 *   POSTMARK_MESSAGE_STREAM   plain variable, optional: the message stream; default "outbound",
 *                             Postmark's transactional stream
 */

export const POSTMARK_URL = 'https://api.postmarkapp.com/email';
/** Postmark's default transactional stream. */
export const DEFAULT_STREAM = 'outbound';
/** How long to wait for Postmark before the mail counts as failed. */
export const TIMEOUT_MS = 10_000;

export interface MailEnv {
  POSTMARK_SERVER_TOKEN?: string;
  POSTMARK_MESSAGE_STREAM?: string;
}

export interface Mail {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

/**
 * A value for a field that ends up in a mail header (From, To, Reply-To, Subject): one line.
 * Line breaks (CR, LF, NEL, the Unicode line and paragraph separators) and every other control
 * character become a space, so nothing a visitor typed can start a header of its own.
 */
export const headerValue = (value: string) =>
  value
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim();

/** Sends one mail; true when Postmark took it. `label` names the form in the log line. */
export async function sendMail(env: MailEnv, mail: Mail, label: string): Promise<boolean> {
  const token = env.POSTMARK_SERVER_TOKEN ?? '';
  const scrub = (s: string) => (token ? s.split(token).join('[token]') : s).slice(0, 500);
  try {
    const res = await fetch(POSTMARK_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Postmark-Server-Token': token,
      },
      body: JSON.stringify({
        From: headerValue(mail.from),
        To: headerValue(mail.to),
        ReplyTo: headerValue(mail.replyTo),
        Subject: headerValue(mail.subject),
        TextBody: mail.text,
        HtmlBody: mail.html,
        MessageStream: env.POSTMARK_MESSAGE_STREAM || DEFAULT_STREAM,
      }),
      // Never follow a redirect: it would carry the body and the token's header to another host.
      // A 3xx counts as a failed send, like any answer but 200.
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const body = await res.text();
    let answer: { ErrorCode?: number; Message?: string } = {};
    try {
      answer = JSON.parse(body);
    } catch {
      // Not JSON (a proxy's error page, say): logged as text below.
    }
    if (res.ok && answer.ErrorCode === 0) return true;
    const detail = answer.ErrorCode !== undefined ? `ErrorCode ${answer.ErrorCode}: ${answer.Message ?? ''}` : body;
    console.error(`${label}: postmark answered ${res.status}, ${scrub(detail)}`);
    return false;
  } catch (e) {
    const reason = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    console.error(`${label}: postmark send failed, ${scrub(reason)}`);
    return false;
  }
}
