// POST /api/contact (worker/routes/contact.ts over the kit's contact Worker, mail through
// worker/mail.ts): a local D1, the Turnstile and Postmark mocks of tests/helpers/worker.mjs, the
// route's fail-closed answers, the optional fields (project type, timeline, UTM tags) it folds into
// the message, what happens when Postmark fails, and the hourly cron's cleanup of stored leads.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startTestWorker, TURNSTILE, POSTMARK } from './helpers/worker.mjs';

const SECRETS = { TURNSTILE_SECRET_KEY: TURNSTILE.PASS, POSTMARK_SERVER_TOKEN: POSTMARK.TOKEN };
let site;
before(async () => (site = await startTestWorker({ secrets: SECRETS, d1: true })));
after(() => site?.dispose());

const leads = () => site.d1('SELECT email, message, locale, mail_sent FROM contact_submissions ORDER BY id DESC');
const lead = (extra = {}) => ({
  locale: 'en',
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  confirmEmail: 'ada@example.com',
  message: 'We want to render our catalog.',
  company: '',
  'cf-turnstile-response': TURNSTILE.TOKEN,
  ...extra,
});
const post = (fields, ip = '192.0.2.10') =>
  site.request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': ip },
    data: new URLSearchParams(fields).toString(),
  });

/** Counts before a request, to see what it stored or sent. */
const snapshot = async () => ({ mail: site.calls.mail.length, turnstile: site.calls.turnstile.length, rows: (await leads()).length });

/**
 * Runs `fn` against a Worker of its own with exactly these secrets (`site` points at it meanwhile),
 * with an empty D1 and calls counted from zero. Restarting the shared Worker with other secrets
 * (setSecrets) raced: the restarted Worker could still answer with the old ones.
 */
async function withSecrets(secrets, fn, options = {}) {
  const shared = site;
  site = await startTestWorker({ secrets, d1: true, ...options });
  try {
    await fn();
  } finally {
    await site.dispose();
    site = shared;
  }
}

test('contact: only POST', async () => {
  const res = await site.request('/api/contact');
  assert.equal(res.status, 405);
  assert.equal(res.headers.allow, 'POST');
});

test('contact: a lead that passes Turnstile is mailed to support@ through Postmark and kept in D1', async () => {
  const before = await snapshot();
  const res = await post(lead({ email: 'pass@example.com', confirmEmail: 'pass@example.com' }));
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(site.calls.turnstile.length, before.turnstile + 1);
  assert.deepEqual(site.calls.turnstile.at(-1), { secret: TURNSTILE.PASS, token: TURNSTILE.TOKEN });
  assert.equal(site.calls.mail.length, before.mail + 1);
  const mail = site.calls.mail.at(-1);
  assert.equal(mail.url, 'https://api.postmarkapp.com/email');
  assert.equal(mail.method, 'POST');
  assert.equal(mail.headers['x-postmark-server-token'], POSTMARK.TOKEN);
  assert.equal(mail.headers['content-type'], 'application/json');
  assert.equal(mail.headers.accept, 'application/json');
  assert.equal(mail.headers.authorization, undefined);
  assert.deepEqual(mail.body, {
    From: 'opensheetmusicdisplay.org <noreply@phonicscore.com>',
    To: 'support@opensheetmusicdisplay.org',
    ReplyTo: 'pass@example.com',
    Subject: 'Contact form: Ada Lovelace',
    TextBody: 'New contact form submission (en).\n\nName: Ada Lovelace\nEmail: pass@example.com\n\nMessage:\nWe want to render our catalog.\n',
    HtmlBody:
      '<p>New contact form submission (en).</p><p><strong>Name:</strong> Ada Lovelace<br><strong>Email:</strong> pass@example.com</p>' +
      '<p><strong>Message:</strong></p><p>We want to render our catalog.</p>',
    MessageStream: 'outbound',
  });
  // The token travels in its header and nowhere else: not in the body, not in a log line.
  assert.doesNotMatch(JSON.stringify(mail.body), new RegExp(POSTMARK.TOKEN));
  assert.ok(!site.logs.some((line) => line.includes(POSTMARK.TOKEN)));
  const rows = await leads();
  assert.equal(rows.length, before.rows + 1);
  assert.deepEqual(rows[0], { email: 'pass@example.com', message: 'We want to render our catalog.', locale: 'en', mail_sent: 1 });
  assert.deepEqual(site.calls.other, []);
});

test('contact: a name with line breaks reaches the mail on one line, never as a header of its own', async () => {
  const res = await post(lead({ ...unique('crlf'), firstName: 'Ada\r\nBcc: evil@example.com', lastName: 'Love\rlace\nX-Spam: 1' }), '203.0.113.60');
  assert.equal(res.headers.location, '/custom-development/sent/');
  const mail = site.calls.mail.at(-1).body;
  for (const field of ['From', 'To', 'ReplyTo', 'Subject']) assert.doesNotMatch(mail[field], /[\r\n]/, field);
  assert.equal(mail.Subject, 'Contact form: Ada Bcc: evil@example.com Love lace X-Spam: 1');
  assert.equal(mail.To, 'support@opensheetmusicdisplay.org');
  assert.equal(mail.ReplyTo, 'crlf@example.com');
});

for (const [what, email] of [
  ['a line break', 'ada@example.com\r\nBcc: evil@example.com'],
  ['a second address', 'ada@example.com,evil@example.com'],
  ['a display name', 'Ada <ada@example.com>'],
  ['a semicolon', 'ada@example.com;evil@example.com'],
  ['a NEL (U+0085)', 'ada\u0085x@example.com'],
  ['a control character (U+0001)', 'ada\u0001x@example.com'],
  ['DEL (U+007F)', 'ada\u007fx@example.com'],
  ['a line separator (U+2028)', `ada${String.fromCharCode(0x2028)}x@example.com`],
  ['a paragraph separator (U+2029)', `ada${String.fromCharCode(0x2029)}x@example.com`],
]) {
  test(`contact: an email address with ${what} never reaches Reply-To: back to the form, nothing kept`, async () => {
    const before = await snapshot();
    const res = await post(lead({ email, confirmEmail: email }), '203.0.113.61');
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, '/custom-development/?error=1');
    assert.deepEqual(await snapshot(), before);
  });
}

test('contact: POSTMARK_MESSAGE_STREAM picks another message stream', async () => {
  await withSecrets({ ...SECRETS, POSTMARK_MESSAGE_STREAM: 'forms-test' }, async () => {
    const res = await post(lead(unique('stream')));
    assert.equal(res.headers.location, '/custom-development/sent/');
    assert.equal(site.calls.mail.at(-1).body.MessageStream, 'forms-test');
  });
});

// Postmark refuses or doesn't answer: the lead is kept (mail_sent 0), the visitor is thanked, and
// one error line is logged, without the token. https://postmarkapp.com/developer/api/overview
const refusing = (status, ErrorCode, Message) => async () => Response.json({ ErrorCode, Message }, { status });
for (const [what, answer, expect] of [
  ['answers 401 (wrong token)', refusing(401, 10, 'The Server Token you provided was invalid.'), /postmark answered 401, ErrorCode 10/],
  ['answers 422 (sender not confirmed)', refusing(422, 400, "The 'From' address you supplied is not a Sender Signature on your account."), /postmark answered 422, ErrorCode 400/],
  ['answers 500', async () => new Response('Internal Server Error', { status: 500 }), /postmark answered 500/],
  ['answers 307 to another host', async () => new Response(null, { status: 307, headers: { Location: 'https://elsewhere.example/email' } }), /postmark answered 307/],
  ['answers 200 with an ErrorCode', refusing(200, 406, 'You tried to send to recipient(s) that have been marked as inactive.'), /postmark answered 200, ErrorCode 406/],
  // (A mock that throws reaches the Worker as a 500 from the dev proxy, so "unreachable" is the
  // 500 case above; the case below takes the route's other branch, fetch giving up.)
  ['doesn\'t answer within 10 seconds', () => new Promise((resolve) => setTimeout(() => resolve(Response.json({ ErrorCode: 0, Message: 'OK' })), 12_000)), /postmark send failed, (TimeoutError|AbortError)/],
]) {
  test(`contact: when Postmark ${what}, the lead is kept and the visitor thanked, one error logged`, async () => {
    // The token as Postmark might echo it: it still must not reach the log.
    const echo = async (req) => {
      const res = await answer(req);
      const text = await res.text();
      return new Response(text.replace('was invalid', `${POSTMARK.TOKEN} was invalid`), { status: res.status, headers: res.headers });
    };
    await withSecrets(SECRETS, async () => {
      const res = await post(lead(unique('failing')), '203.0.113.70');
      assert.equal(res.status, 303);
      assert.equal(res.headers.location, '/custom-development/sent/');
      assert.equal(site.calls.byHost[POSTMARK.HOST].length, 1);
      assert.deepEqual(await leads(), [{ email: 'failing@example.com', message: MESSAGE, locale: 'en', mail_sent: 0 }]);
      await new Promise((r) => setTimeout(r, 300)); // the log line travels through workerd's stderr
      const errors = site.logs.filter((line) => /contact form: postmark/.test(line));
      assert.equal(errors.length, 1, errors.join('\n'));
      assert.match(errors[0], expect);
      assert.ok(!site.logs.some((line) => line.includes(POSTMARK.TOKEN)), 'the token is in no log line');
      assert.deepEqual(site.calls.other, [], 'no other host asked (no Resend, no redirect followed)');
      assert.equal(site.calls.byHost['api.resend.com'], undefined);
    }, { outbound: { [POSTMARK.HOST]: echo } });
  });
}

test('contact: without the DB binding a valid lead is refused with a 503, nothing sent', async () => {
  const noDb = await startTestWorker({ secrets: SECRETS, bindings: { DB: { type: 'plain_text', value: '' } } });
  try {
    const res = await noDb.request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': '198.51.100.30' },
      data: new URLSearchParams(lead()).toString(),
    });
    assert.equal(res.status, 503);
    assert.match(res.body, /support@opensheetmusicdisplay\.org/);
    assert.equal(noDb.calls.mail.length, 0);
    assert.equal(noDb.calls.turnstile.length, 0);
  } finally {
    await noDb.dispose();
  }
});

test('contact: a lead that fails Turnstile goes back to the form, unsent and unstored', async () => {
  await withSecrets({ ...SECRETS, TURNSTILE_SECRET_KEY: TURNSTILE.FAIL }, async () => {
    const before = await snapshot();
    const res = await post(lead({ email: 'fail@example.com', confirmEmail: 'fail@example.com' }));
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, '/custom-development/?error=1');
    assert.equal(site.calls.turnstile.length, before.turnstile + 1, 'Turnstile was asked');
    assert.equal(site.calls.mail.length, before.mail);
    assert.equal((await leads()).length, before.rows);
  });
});

for (const [what, extra] of [
  ['without the token field', { 'cf-turnstile-response': undefined }],
  ['with an empty token', { 'cf-turnstile-response': '' }],
  ['with a blank token', { 'cf-turnstile-response': '   ' }],
  ['without the token, honeypot filled', { 'cf-turnstile-response': undefined, company: 'Spam Inc.' }],
]) {
  test(`contact: a lead ${what} goes back to the form, Turnstile unasked, nothing kept`, async () => {
    const before = await snapshot();
    const fields = lead(extra);
    for (const [k, v] of Object.entries(fields)) if (v === undefined) delete fields[k];
    const res = await post(fields);
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, '/custom-development/?error=turnstile');
    assert.deepEqual(await snapshot(), before);
  });
}

// Fails closed: without either secret the form takes no lead at all.
for (const [missing, secrets] of [
  ['TURNSTILE_SECRET_KEY', { POSTMARK_SERVER_TOKEN: SECRETS.POSTMARK_SERVER_TOKEN }],
  ['POSTMARK_SERVER_TOKEN', { TURNSTILE_SECRET_KEY: SECRETS.TURNSTILE_SECRET_KEY }],
  ['both secrets', {}],
]) {
  test(`contact: without ${missing} a valid lead is refused, nothing stored or sent`, async () => {
    await withSecrets(secrets, async () => {
      const before = await snapshot();
      const res = await post(lead({ email: 'closed@example.com', confirmEmail: 'closed@example.com' }));
      assert.equal(res.status, 503);
      assert.equal(res.headers.location, undefined);
      assert.equal(res.headers['cache-control'], 'no-store');
      assert.match(res.body, /support@opensheetmusicdisplay\.org/);
      assert.deepEqual(await snapshot(), before);
      assert.deepEqual(site.calls.other, []);
      assert.equal((await site.request('/api/contact')).status, 405);
    });
  });
}

test('contact: the honeypot pretends success and does nothing', async () => {
  const before = await snapshot();
  const res = await post(lead({ company: 'Spam Inc.' }));
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(site.calls.mail.length, before.mail);
  assert.equal((await leads()).length, before.rows);
});

test('contact: missing fields and a mistyped address go back to the form', async () => {
  assert.equal((await post(lead({ message: '' }))).headers.location, '/custom-development/?error=1');
  assert.equal((await post(lead({ email: 'not-an-address', confirmEmail: 'not-an-address' }))).headers.location, '/custom-development/?error=1');
  assert.equal((await post(lead({ confirmEmail: 'other@example.com' }))).headers.location, '/custom-development/?error=mismatch');
});

test('contact: a body that is no form gets the kit\'s 400', async () => {
  const res = await site.request('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, data: '{"a":1}' });
  assert.equal(res.status, 400);
});

test('contact: the sixth lead from one address in ten minutes waits', async () => {
  const ip = '198.51.100.7';
  for (let i = 1; i <= 5; i++) {
    const res = await post(lead({ email: `rate${i}@example.com`, confirmEmail: `rate${i}@example.com` }), ip);
    assert.equal(res.headers.location, '/custom-development/sent/', `lead ${i}`);
  }
  const before = await snapshot();
  const res = await post(lead({ email: 'rate6@example.com', confirmEmail: 'rate6@example.com' }), ip);
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, '/custom-development/?error=rate');
  assert.equal(site.calls.mail.length, before.mail);
  assert.equal((await leads()).length, before.rows);
});

// The form's optional fields: project type, timeline and UTM tags, folded into the message.
const MESSAGE = 'We want to render our catalog.';
const lastMail = () => site.calls.mail.at(-1).body;
const storedMessage = async (email) => (await leads()).find((r) => r.email === email)?.message;
const unique = (name) => ({ email: `${name}@example.com`, confirmEmail: `${name}@example.com` });

test('contact: project type and timeline reach the mail and D1 as their English labels', async () => {
  const before = await snapshot();
  const res = await post(lead({ ...unique('extras'), projectType: 'integration', timeline: 'quarter' }), '203.0.113.21');
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(site.calls.mail.length, before.mail + 1);
  const expected = `${MESSAGE}\n\n--\nProject type: Integration into our product\nTimeline: Within three months`;
  assert.match(lastMail().TextBody, new RegExp(`Message:\\n${expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n`));
  assert.match(lastMail().HtmlBody, /Project type: Integration into our product<br>Timeline: Within three months/);
  assert.equal(await storedMessage('extras@example.com'), expected);
});

test('contact: an unknown project type or timeline is dropped, the message stays as typed', async () => {
  const res = await post(lead({ ...unique('unknown'), projectType: 'free-money', timeline: '<script>' }), '203.0.113.22');
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(await storedMessage('unknown@example.com'), MESSAGE);
  assert.doesNotMatch(lastMail().TextBody, /Project type|Timeline|free-money|script/);
});

test('contact: empty optional fields add nothing', async () => {
  const res = await post(lead({ ...unique('empty'), projectType: '', timeline: '', utm_source: '', utm_medium: '  ' }), '203.0.113.23');
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(await storedMessage('empty@example.com'), MESSAGE);
});

test('contact: UTM tags become one "Came from" line, cleaned and cut', async () => {
  const res = await post(
    lead({
      ...unique('utm'),
      timeline: 'asap',
      utm_source: 'github',
      utm_medium: 'readme\r\nBcc: spam@example.com',
      utm_campaign: 'x'.repeat(300),
      utm_content: 'hire-us',
    }),
    '203.0.113.24',
  );
  assert.equal(res.headers.location, '/custom-development/sent/');
  const stored = await storedMessage('utm@example.com');
  const lines = stored.split('\n');
  assert.deepEqual(lines.slice(0, 4), [MESSAGE, '', '--', 'Timeline: As soon as possible']);
  assert.equal(lines.length, 5, 'one line for all tags, no line break smuggled in');
  assert.equal(
    lines[4],
    `Came from: utm_source=github, utm_medium=readme Bcc: spam@example.com, utm_campaign=${'x'.repeat(100)}, utm_content=hire-us`,
  );
  assert.equal(lastMail().ReplyTo, 'utm@example.com');
  assert.equal(lastMail().Subject, 'Contact form: Ada Lovelace');
});

test('contact: a multipart form is folded the same way', async () => {
  const boundary = '----osmdtest';
  const fields = lead({ ...unique('multipart'), projectType: 'mobile' });
  const data =
    Object.entries(fields)
      .map(([k, v]) => `--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`)
      .join('') + `--${boundary}--\r\n`;
  const res = await site.request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': `multipart/form-data; boundary=${boundary}`, 'CF-Connecting-IP': '203.0.113.25' },
    data,
  });
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(await storedMessage('multipart@example.com'), `${MESSAGE}\n\n--\nProject type: A mobile app`);
});

test('contact: optional fields never fill an empty message', async () => {
  const before = await snapshot();
  const res = await post(lead({ ...unique('nomessage'), message: '', projectType: 'feature', utm_source: 'github' }), '203.0.113.26');
  assert.equal(res.headers.location, '/custom-development/?error=1');
  assert.deepEqual(await snapshot(), before);
});

test('contact: a message over 5,000 characters goes back to the form, Turnstile unasked, nothing kept', async () => {
  const before = await snapshot();
  const res = await post(lead({ ...unique('long'), message: 'a'.repeat(5001) }), '203.0.113.27');
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, '/custom-development/?error=1');
  assert.deepEqual(await snapshot(), before);
});

test('contact: 5,000 characters pass, line breaks counted once as in the textarea', async () => {
  const message = `${'a'.repeat(2499)}\r\n${'b'.repeat(2500)}`; // 5,000 in the textarea, 5,001 bytes as sent
  const res = await post(lead({ ...unique('exact'), message }), '203.0.113.28');
  assert.equal(res.headers.location, '/custom-development/sent/');
  const stored = await storedMessage('exact@example.com');
  assert.equal(stored.length, 5000, 'stored with LF line breaks');
  assert.doesNotMatch(stored, /\r/);
});

test('contact: the honeypot still pretends success with the optional fields', async () => {
  const before = await snapshot();
  const res = await post(lead({ company: 'Spam Inc.', projectType: 'feature', utm_source: 'spam' }), '203.0.113.29');
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.deepEqual(await snapshot(), before);
});

test('contact: the rate limit still counts per address after folding', async () => {
  const ip = '198.51.100.8';
  for (let i = 1; i <= 5; i++) {
    const res = await post(lead({ ...unique(`fold-rate${i}`), projectType: 'other', utm_source: 'test' }), ip);
    assert.equal(res.headers.location, '/custom-development/sent/', `lead ${i}`);
  }
  const before = await snapshot();
  const res = await post(lead({ ...unique('fold-rate6'), projectType: 'other' }), ip);
  assert.equal(res.headers.location, '/custom-development/?error=rate');
  // The kit asks Turnstile before it counts, so only mail and D1 stay as they were.
  assert.equal(site.calls.mail.length, before.mail);
  assert.equal((await leads()).length, before.rows);
});

test('contact: a form in another language goes back to the form in its own language', async () => {
  const res = await post(lead({ ...unique('de'), locale: 'de', 'cf-turnstile-response': '' }), '203.0.113.30');
  assert.equal(res.headers.location, '/de/custom-development/?error=turnstile');
  const long = await post(lead({ ...unique('de'), locale: 'de', message: 'a'.repeat(5001) }), '203.0.113.30');
  assert.equal(long.headers.location, '/de/custom-development/?error=1');
});

// What the route checks is what the kit reads: one record of the form's fields, rebuilt.
const multipart = (parts) => {
  const boundary = '----osmdparts';
  const data =
    parts
      .map(([name, value, filename]) =>
        `--${boundary}\r\nContent-Disposition: form-data; name="${name}"${filename ? `; filename="${filename}"\r\nContent-Type: text/plain` : ''}\r\n\r\n${value}\r\n`,
      )
      .join('') + `--${boundary}--\r\n`;
  return { boundary, data };
};
const postMultipart = (parts, ip) => {
  const { boundary, data } = multipart(parts);
  return site.request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': `multipart/form-data; boundary=${boundary}`, 'CF-Connecting-IP': ip },
    data,
  });
};
const partsOf = (fields) => Object.entries(fields).map(([k, v]) => [k, v]);

test('contact: a Turnstile token sent as a file part counts as no token: refused, Turnstile unasked, nothing kept', async () => {
  const before = await snapshot();
  const parts = partsOf(lead(unique('filetoken'))).filter(([k]) => k !== 'cf-turnstile-response');
  parts.push(['cf-turnstile-response', TURNSTILE.TOKEN, 'token.txt']);
  const res = await postMultipart(parts, '203.0.113.40');
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, '/custom-development/?error=turnstile');
  assert.deepEqual(await snapshot(), before, '0 Turnstile calls, 0 mails, no row');
});

test('contact: a message sent as a file part counts as empty: back to the form, nothing kept', async () => {
  const before = await snapshot();
  const parts = partsOf(lead(unique('filemessage'))).filter(([k]) => k !== 'message');
  parts.push(['message', 'We want to render our catalog.', 'message.txt']);
  const res = await postMultipart(parts, '203.0.113.41');
  assert.equal(res.headers.location, '/custom-development/?error=1');
  assert.equal(site.calls.mail.length, before.mail);
  assert.equal((await leads()).length, before.rows);
});

for (const name of ['cf-turnstile-response', 'email', 'message', 'locale', 'hp_field', 'utm_source']) {
  test(`contact: ${name} sent twice makes the post invalid, Turnstile unasked, nothing kept`, async () => {
    const before = await snapshot();
    const fields = new URLSearchParams(lead(unique(`dup-${name}`)));
    if (!fields.has(name)) fields.append(name, 'first');
    fields.append(name, name === 'email' ? 'other@example.com' : name === 'locale' ? 'de' : 'second');
    const res = await site.request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': '203.0.113.42' },
      data: fields.toString(),
    });
    assert.equal(res.headers.location, '/custom-development/?error=1');
    assert.deepEqual(await snapshot(), before);
  });
}

test('contact: fields the form doesn\'t have never reach the kit', async () => {
  const res = await post(lead({ ...unique('unknownfield'), subject: 'Injected subject', to: 'evil@example.com' }), '203.0.113.43');
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.equal(lastMail().To, 'support@opensheetmusicdisplay.org');
  assert.doesNotMatch(JSON.stringify(lastMail()), /Injected subject|evil@example\.com/);
});

test('contact: the form\'s honeypot (hp_field) pretends success and keeps nothing', async () => {
  const before = await snapshot();
  const res = await post(lead({ ...unique('hp'), hp_field: 'https://spam.example' }), '203.0.113.44');
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.deepEqual(await snapshot(), before);
});

test('contact: a lead in another language is stored with its language', async () => {
  const res = await post(lead({ ...unique('german'), locale: 'de' }), '203.0.113.45');
  assert.equal(res.headers.location, '/de/custom-development/sent/');
  const row = (await leads()).find((r) => r.email === 'german@example.com');
  assert.equal(row.locale, 'de');
  assert.match(lastMail().TextBody, /\(de\)/);
});

test('contact: an unknown locale is stored as English', async () => {
  await post(lead({ ...unique('klingon'), locale: 'tlh' }), '203.0.113.46');
  assert.equal((await leads()).find((r) => r.email === 'klingon@example.com').locale, 'en');
});

for (const [i, [name, ok, tooLong]] of [
  ['firstName', 'a'.repeat(200), 'a'.repeat(201)],
  ['lastName', 'b'.repeat(200), 'b'.repeat(201)],
  ['email', `${'e'.repeat(242)}@example.com`, `${'e'.repeat(243)}@example.com`],
  ['projectType', 'feature', 'p'.repeat(41)],
  ['timeline', 'asap', 't'.repeat(41)],
].entries()) {
  test(`contact: ${name} is taken at ${ok.length} characters and refused at ${tooLong.length}`, async () => {
    const both = name === 'email' ? (v) => ({ email: v, confirmEmail: v }) : (v) => ({ [name]: v });
    const accepted = await post(lead({ ...unique(`limit-${name}`), ...both(ok) }), `198.18.0.${i + 1}`);
    assert.equal(accepted.headers.location, '/custom-development/sent/', 'at the limit');
    const before = await snapshot();
    const refused = await post(lead({ ...unique(`over-${name}`), ...both(tooLong) }), `198.18.1.${i + 1}`);
    assert.equal(refused.headers.location, '/custom-development/?error=1', 'over the limit');
    assert.deepEqual(await snapshot(), before);
  });
}

test('contact: a Turnstile token over 2,048 characters goes back to the form, Turnstile unasked', async () => {
  const before = await snapshot();
  const res = await post(lead({ ...unique('longtoken'), 'cf-turnstile-response': 't'.repeat(2049) }), '198.18.2.1');
  assert.equal(res.headers.location, '/custom-development/?error=1');
  assert.deepEqual(await snapshot(), before);
});

test('contact: the confirming email is limited as well', async () => {
  const long = `${'e'.repeat(243)}@example.com`;
  const res = await post(lead({ ...unique('confirmlong'), confirmEmail: long }), '203.0.113.48');
  assert.equal(res.headers.location, '/custom-development/?error=1');
});

test('contact: the stored message is the typed one with LF breaks plus the folded lines, at most 6,000 characters', async () => {
  const typed = Array.from({ length: 1000 }, () => 'abcd').join('\r\n'); // 4,999 in the textarea, 5,998 as sent
  assert.equal(typed.replace(/\r\n/g, '\n').length, 4999);
  const utm = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map((k) => [k, 'u'.repeat(300)]));
  const res = await post(lead({ ...unique('folded'), message: typed, projectType: 'integration', timeline: 'quarter', ...utm }), '203.0.113.49');
  assert.equal(res.headers.location, '/custom-development/sent/');
  const stored = await storedMessage('folded@example.com');
  assert.doesNotMatch(stored, /\r/);
  const came = `Came from: ${['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map((k) => `${k}=${'u'.repeat(100)}`).join(', ')}`;
  const expected = `${typed.replace(/\r\n/g, '\n')}\n\n--\nProject type: Integration into our product\nTimeline: Within three months\n${came}`;
  assert.equal(stored, expected);
  assert.ok(stored.length <= 6000, `${stored.length} characters`);
});

test('contact: UTM values lose zero-width and bidirectional formatting characters', async () => {
  const res = await post(lead({ ...unique('bidi'), utm_source: 'git​hub‮', utm_medium: '⁦read‍me⁩﻿' }), '203.0.113.50');
  assert.equal(res.headers.location, '/custom-development/sent/');
  assert.match(await storedMessage('bidi@example.com'), /\nCame from: utm_source=github, utm_medium=readme$/);
});

// Bodies this large don't fit into one command-line argument on Linux (curl's --data-raw), so
// these go through Node's fetch: with a length, and as a stream without one.
async function postLarge(body, ip, { chunked = false } = {}) {
  const bytes = new TextEncoder().encode(body);
  const res = await fetch(`${site.base}/api/contact`, {
    method: 'POST',
    redirect: 'manual',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': ip },
    body: chunked
      ? new ReadableStream({
          start(controller) {
            for (let at = 0; at < bytes.length; at += 16_384) controller.enqueue(bytes.slice(at, at + 16_384));
            controller.close();
          },
        })
      : bytes,
    ...(chunked ? { duplex: 'half' } : {}),
  });
  return { status: res.status, text: await res.text() };
}

test('contact: a body over 131,072 bytes gets a 413 before it is read, nothing kept', async () => {
  const before = await snapshot();
  const big = new URLSearchParams(lead({ ...unique('big'), message: 'x'.repeat(140_000) })).toString();
  const res = await postLarge(big, '203.0.113.51');
  assert.equal(res.status, 413);
  assert.match(res.text, /support@opensheetmusicdisplay\.org/);
  assert.deepEqual(await snapshot(), before);
});

test('contact: a chunked body without a length is cut off at 131,072 bytes too', async () => {
  const before = await snapshot();
  const big = new URLSearchParams(lead({ ...unique('chunked'), message: 'x'.repeat(140_000) })).toString();
  const res = await postLarge(big, '203.0.113.52', { chunked: true });
  assert.equal(res.status, 413);
  assert.deepEqual(await snapshot(), before);
});

test('contact: a body just under the limit is read', async () => {
  const fields = lead({ ...unique('underlimit'), message: 'ok' });
  const body = `${new URLSearchParams(fields).toString()}&pad=${'p'.repeat(130_000)}`;
  assert.ok(body.length <= 131_072, `${body.length} bytes`);
  const res = await postLarge(body, '203.0.113.54', { chunked: true });
  assert.equal(res.status, 303);
  assert.equal(await storedMessage('underlimit@example.com'), 'ok');
});

test('contact: the largest legitimate form fits under the body limit', async () => {
  // Every field at its limit in 3-byte characters, the widest per character the textarea counts
  // (URL-encoded: 9 bytes each; a 4-byte character counts as 2, so it is 6 bytes per count).
  const wide = (n) => '\u8b5c'.repeat(n);
  const fields = lead({
    ...unique('largest'),
    firstName: wide(200),
    lastName: wide(200),
    message: wide(5000),
    utm_source: wide(100),
    utm_medium: wide(100),
    utm_campaign: wide(100),
    utm_term: wide(100),
    utm_content: wide(100),
  });
  const body = new URLSearchParams(fields).toString();
  assert.ok(body.length < 131_072, `${body.length} bytes`);
  const res = await postLarge(body, '203.0.113.53');
  assert.equal(res.status, 303);
  const stored = (await leads()).find((r) => r.email === 'largest@example.com').message;
  assert.ok(stored.startsWith(`${wide(5000)}\n\n--\nCame from: utm_source=${wide(100)},`));
  assert.ok(stored.length <= 6000, `${stored.length} characters stored`);
});

test('contact: other /api/ addresses are no route', async () => {
  for (const headers of [{}, { Cookie: 'lang=de' }]) {
    assert.equal((await site.request('/api/nothing', { headers })).status, 404);
    assert.equal((await site.request('/api/nothing/', { headers })).status, 404);
  }
});

// The kit's own test/contact.test.mjs covers contactCleanup's edges; this proves the site runs it
// from its Cron Trigger with the periods the privacy policy states: the IP address for a day, the
// lead for 30 days.
test('contact: the hourly cron takes the IP address off leads after a day and deletes leads after 30 days', async () => {
  // A Worker of its own with the whole database, as in production (the same run cleans up the
  // sponsor sign-ups): the Cron Trigger's handler, and console.log lines in its logs.
  const cron = await startTestWorker({
    d1: ['node_modules/@phonicscore/astro-kit/worker/schema.sql', 'worker/sponsor-signups.sql'],
    scheduled: true,
    logLevel: 'log',
  });
  try {
    const seed = (email, age, ip) =>
      cron.d1(
        `INSERT INTO contact_submissions (created_at, locale, first_name, last_name, email, message, ip, user_agent, mail_sent)
         VALUES (datetime('now', '${age}'), 'en', 'Ada', 'Lovelace', '${email}', 'We want to render our catalog.', '${ip}', 'test-agent', 1)`,
      );
    await seed('hour@example.com', '-1 hour', '192.0.2.61');
    await seed('days@example.com', '-2 days', '192.0.2.62');
    await seed('month@example.com', '-31 days', '192.0.2.63');

    const from = cron.logs.length;
    const res = await cron.scheduled();
    assert.equal(res.status, 200);
    const lines = () => cron.logs.slice(from).join('\n');
    for (let i = 0; i < 100 && !/contact-cleanup:/.test(lines()); i++) await new Promise((r) => setTimeout(r, 100));
    assert.match(lines(), /contact-cleanup: 2 IP addresses removed \(older than 24 h\); 1 submissions deleted \(older than 30 days\)/);
    assert.deepEqual(await cron.d1('SELECT email, ip, user_agent FROM contact_submissions ORDER BY id'), [
      { email: 'hour@example.com', ip: '192.0.2.61', user_agent: 'test-agent' },
      { email: 'days@example.com', ip: null, user_agent: 'test-agent' },
    ]);
    assert.doesNotMatch(lines(), /@example\.com|192\.0\.2\./, 'no address in the logs');
  } finally {
    await cron.dispose();
  }
});
