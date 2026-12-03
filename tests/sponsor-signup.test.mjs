// POST /api/sponsor-signup (worker/routes/sponsor-signup.ts): a local D1 with the table of
// worker/sponsor-signups.sql, the Turnstile and Postmark mocks of tests/helpers/worker.mjs, every
// answer the route can give, Postmark failing included, and the hourly cron's cleanup.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { startTestWorker, TURNSTILE, POSTMARK } from './helpers/worker.mjs';

const SECRETS = { TURNSTILE_SECRET_KEY: TURNSTILE.PASS, POSTMARK_SERVER_TOKEN: POSTMARK.TOKEN };
const FORM = '/github-sponsor-sign-up/';
const SENT = '/github-sponsor-sign-up/sent/';
let site;
before(async () => (site = await startTestWorker({ secrets: SECRETS, d1: ['worker/sponsor-signups.sql'] })));
after(() => site?.dispose());

const HONEYPOT = 'osmd_hp_leave_empty';
const rows = () => site.d1('SELECT github, discord, email, ip, mail_sent FROM sponsor_signups ORDER BY id DESC');
const signUp = (extra = {}) => ({
  github: 'ada-lovelace',
  discord: 'ada.l',
  email: 'ada@example.com',
  osmd_hp_leave_empty: '',
  'cf-turnstile-response': TURNSTILE.TOKEN,
  ...extra,
});
let nextIp = 10;
/** Each sign-up from its own address unless one is given, so the rate limit stays out of the way. */
const post = (fields, ip = `192.0.2.${nextIp++}`) => {
  const body = { ...fields };
  for (const [k, v] of Object.entries(body)) if (v === undefined) delete body[k];
  return site.request('/api/sponsor-signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': ip },
    data: new URLSearchParams(body).toString(),
  });
};

/** Counts before a request, to see what it stored or sent. */
const snapshot = async () => ({ mail: site.calls.mail.length, turnstile: site.calls.turnstile.length, rows: (await rows()).length });

/**
 * Runs `fn` against a Worker of its own with exactly these secrets (`site` points at it meanwhile),
 * with an empty table and calls counted from zero. Restarting the shared Worker with other secrets
 * (setSecrets) raced: the restarted Worker could still answer with the old ones.
 */
async function withSecrets(secrets, fn) {
  const shared = site;
  site = await startTestWorker({ secrets, d1: ['worker/sponsor-signups.sql'] });
  try {
    await fn();
  } finally {
    await site.dispose();
    site = shared;
  }
}

test('sponsor sign-up: only POST', async () => {
  for (const method of ['GET', 'PUT']) {
    const res = await site.request('/api/sponsor-signup', { method });
    assert.equal(res.status, 405, method);
    assert.equal(res.headers.allow, 'POST');
  }
});

test('sponsor sign-up: a sign-up that passes Turnstile is mailed to support@ and kept in D1', async () => {
  const before = await snapshot();
  const res = await post(signUp(), '203.0.113.5');
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, SENT);
  assert.deepEqual(site.calls.turnstile.at(-1), { secret: TURNSTILE.PASS, token: TURNSTILE.TOKEN });
  assert.equal(site.calls.mail.length, before.mail + 1);
  const mail = site.calls.mail.at(-1);
  assert.equal(mail.url, 'https://api.postmarkapp.com/email');
  assert.equal(mail.method, 'POST');
  assert.equal(mail.headers['x-postmark-server-token'], POSTMARK.TOKEN);
  assert.equal(mail.headers['content-type'], 'application/json');
  assert.equal(mail.headers.accept, 'application/json');
  assert.equal(mail.headers.authorization, undefined);
  assert.deepEqual(Object.keys(mail.body).sort(), ['From', 'HtmlBody', 'MessageStream', 'ReplyTo', 'Subject', 'TextBody', 'To']);
  assert.equal(mail.body.To, 'support@opensheetmusicdisplay.org');
  assert.equal(mail.body.From, 'opensheetmusicdisplay.org <noreply@phonicscore.com>');
  assert.equal(mail.body.ReplyTo, 'ada@example.com');
  assert.equal(mail.body.Subject, 'Sponsor sign-up: ada-lovelace');
  assert.equal(mail.body.MessageStream, 'outbound');
  assert.match(mail.body.TextBody, /GitHub: +ada-lovelace \(https:\/\/github\.com\/ada-lovelace\)/);
  assert.match(mail.body.TextBody, /Discord: ada\.l/);
  assert.match(mail.body.TextBody, /Email: +ada@example\.com/);
  assert.match(mail.body.HtmlBody, /<a href="https:\/\/github\.com\/ada-lovelace">ada-lovelace<\/a>/);
  assert.doesNotMatch(JSON.stringify(mail.body), new RegExp(POSTMARK.TOKEN));
  assert.ok(!site.logs.some((line) => line.includes(POSTMARK.TOKEN)), 'the token is in no log line');
  const stored = await rows();
  assert.equal(stored.length, before.rows + 1);
  assert.deepEqual(stored[0], { github: 'ada-lovelace', discord: 'ada.l', email: 'ada@example.com', ip: '203.0.113.5', mail_sent: 1 });
  assert.deepEqual(site.calls.other, []);
});

test('sponsor sign-up: GitHub names arrive as @name or profile links too; Discord is optional', async () => {
  for (const [given, stored] of [
    ['@grace-h', 'grace-h'],
    ['https://github.com/Grace-H/', 'Grace-H'],
    ['github.com/grace-h', 'grace-h'],
  ]) {
    const res = await post(signUp({ github: given, discord: '' }));
    assert.equal(res.headers.location, SENT, given);
    const [row] = await rows();
    assert.equal(row.github, stored);
    assert.equal(row.discord, '');
  }
  assert.match(site.calls.mail.at(-1).body.TextBody, /Discord: \(none given\)/);
});

test('sponsor sign-up: the HTML mail escapes what the sponsor typed', async () => {
  const res = await post(signUp({ discord: '<b>x</b>&"y"' }));
  assert.equal(res.headers.location, SENT);
  assert.match(site.calls.mail.at(-1).body.HtmlBody, /&lt;b&gt;x&lt;\/b&gt;&amp;&quot;y&quot;/);
});

test('sponsor sign-up: Turnstile says no, back to the form, nothing kept', async () => {
  await withSecrets({ ...SECRETS, TURNSTILE_SECRET_KEY: TURNSTILE.FAIL }, async () => {
    const before = await snapshot();
    const res = await post(signUp());
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, `${FORM}?error=turnstile`);
    assert.equal(site.calls.turnstile.length, before.turnstile + 1, 'Turnstile was asked');
    assert.equal(site.calls.mail.length, before.mail);
    assert.equal((await rows()).length, before.rows);
  });
});

for (const [what, extra] of [
  ['without the token field', { 'cf-turnstile-response': undefined }],
  ['with an empty token', { 'cf-turnstile-response': '' }],
  ['with a blank token', { 'cf-turnstile-response': '   ' }],
  ['without the token, honeypot filled', { 'cf-turnstile-response': undefined, [HONEYPOT]: 'Spam Inc.' }],
]) {
  test(`sponsor sign-up: ${what} goes back to the form, Turnstile unasked, nothing kept`, async () => {
    const before = await snapshot();
    const res = await post(signUp(extra));
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, `${FORM}?error=turnstile`);
    assert.deepEqual(await snapshot(), before);
  });
}

test('sponsor sign-up: the honeypot pretends success and does nothing', async () => {
  const before = await snapshot();
  const res = await post(signUp({ [HONEYPOT]: 'Spam Inc.' }));
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, SENT);
  assert.deepEqual(await snapshot(), before);
});

for (const [what, extra, error] of [
  ['no GitHub name', { github: '' }, 'github'],
  ['a GitHub name with a space', { github: 'ada lovelace' }, 'github'],
  ['a GitHub name with a double hyphen', { github: 'ada--l' }, 'github'],
  ['a GitHub name of 40 characters', { github: 'a'.repeat(40) }, 'github'],
  ['a GitHub name ending in a hyphen', { github: 'ada-' }, 'github'],
  ['no email', { email: '' }, 'email'],
  ['an email without a domain', { email: 'ada@' }, 'email'],
  ['an email of 255 characters', { email: `${'a'.repeat(243)}@example.com` }, 'email'],
  ['an email with a comma (a second address)', { email: 'ada@example.com,eve@example.com' }, 'email'],
  ['an email with angle brackets (a display name)', { email: 'Ada <ada@example.com>' }, 'email'],
  ['an email with < in it', { email: 'ada<x@example.com' }, 'email'],
  ['an email with > in it', { email: 'ada@example.com>' }, 'email'],
  ['an email with a line break (a header of its own)', { email: 'ada@example.com\r\nBcc: x@example.com' }, 'email'],
  ['an email with a NEL (U+0085)', { email: 'ada\u0085x@example.com' }, 'email'],
  ['an email with a control character (U+0001)', { email: 'ada\u0001x@example.com' }, 'email'],
  ['an email with DEL (U+007F)', { email: 'ada\u007fx@example.com' }, 'email'],
  ['an email with a line separator (U+2028)', { email: `ada${String.fromCharCode(0x2028)}x@example.com` }, 'email'],
  ['an email with a paragraph separator (U+2029)', { email: `ada${String.fromCharCode(0x2029)}x@example.com` }, 'email'],
  ['a GitHub name with a line break', { github: 'ada\r\nBcc: x@example.com' }, 'github'],
  ['a Discord name of 38 characters', { discord: 'd'.repeat(38) }, 'discord'],
  ['a Discord name with a line break', { discord: 'ada\nBcc: x@example.com' }, 'discord'],
]) {
  test(`sponsor sign-up: ${what} goes back with ?error=${error}, Turnstile unasked, nothing kept`, async () => {
    const before = await snapshot();
    const res = await post(signUp(extra));
    assert.equal(res.status, 303);
    assert.equal(res.headers.location, `${FORM}?error=${error}`);
    assert.deepEqual(await snapshot(), before);
  });
}

test('sponsor sign-up: a body that is no form gets a 400', async () => {
  const before = await snapshot();
  const res = await site.request('/api/sponsor-signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, data: '{"github":"ada"}' });
  assert.equal(res.status, 400);
  assert.deepEqual(await snapshot(), before);
});

// Fails closed: without either secret the form takes no sign-up at all.
for (const [missing, secrets] of [
  ['TURNSTILE_SECRET_KEY', { POSTMARK_SERVER_TOKEN: SECRETS.POSTMARK_SERVER_TOKEN }],
  ['POSTMARK_SERVER_TOKEN', { TURNSTILE_SECRET_KEY: SECRETS.TURNSTILE_SECRET_KEY }],
  ['both secrets', {}],
]) {
  test(`sponsor sign-up: without ${missing} a valid sign-up is refused, nothing stored or sent`, async () => {
    await withSecrets(secrets, async () => {
      const before = await snapshot();
      const res = await post(signUp());
      assert.equal(res.status, 503);
      assert.equal(res.headers.location, undefined);
      assert.equal(res.headers['cache-control'], 'no-store');
      assert.match(res.headers['content-type'], /^text\/plain/);
      assert.match(res.body, /support@opensheetmusicdisplay\.org/);
      assert.deepEqual(await snapshot(), before);
      assert.deepEqual(site.calls.other, []);
      assert.equal((await site.request('/api/sponsor-signup')).status, 405);
    });
  });
}

// Postmark refuses or doesn't answer: the sign-up is kept (mail_sent 0), the sponsor is thanked,
// and one error line is logged, without the token. https://postmarkapp.com/developer/api/overview
const refusing = (status, ErrorCode, Message) => async () => Response.json({ ErrorCode, Message }, { status });
for (const [what, answer, expect] of [
  ['answers 401 (wrong token)', refusing(401, 10, `The Server Token you provided (${POSTMARK.TOKEN}) was invalid.`), /postmark answered 401, ErrorCode 10/],
  ['answers 422', refusing(422, 300, 'Invalid email request'), /postmark answered 422, ErrorCode 300/],
  ['answers 500', async () => new Response('Internal Server Error', { status: 500 }), /postmark answered 500/],
  ['answers 307 to another host', async () => new Response(null, { status: 307, headers: { Location: 'https://elsewhere.example/email' } }), /postmark answered 307/],
  // (A mock that throws reaches the Worker as a 500 from the dev proxy, so "unreachable" is the
  // 500 case above; the case below takes the route's other branch, fetch giving up.)
  ['doesn\'t answer within 10 seconds', () => new Promise((resolve) => setTimeout(() => resolve(Response.json({ ErrorCode: 0, Message: 'OK' })), 12_000)), /postmark send failed, (TimeoutError|AbortError)/],
]) {
  test(`sponsor sign-up: when Postmark ${what}, the sign-up is kept with mail_sent 0, one error logged`, async () => {
    const failing = await startTestWorker({
      secrets: SECRETS,
      d1: ['worker/sponsor-signups.sql'],
      outbound: { [POSTMARK.HOST]: answer },
    });
    try {
      const res = await failing.request('/api/sponsor-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': '198.51.100.20' },
        data: new URLSearchParams(signUp()).toString(),
      });
      assert.equal(res.status, 303);
      assert.equal(res.headers.location, SENT);
      assert.equal(failing.calls.byHost[POSTMARK.HOST].length, 1);
      const stored = await failing.d1('SELECT github, mail_sent FROM sponsor_signups');
      assert.deepEqual(stored, [{ github: 'ada-lovelace', mail_sent: 0 }]);
      await new Promise((r) => setTimeout(r, 300)); // the log line travels through workerd's stderr
      const errors = failing.logs.filter((line) => /sponsor sign-up: postmark/.test(line));
      assert.equal(errors.length, 1, errors.join('\n'));
      assert.match(errors[0], expect);
      assert.ok(!failing.logs.some((line) => line.includes(POSTMARK.TOKEN)), 'the token is in no log line');
      assert.deepEqual(failing.calls.other, [], 'no other host asked (no Resend, no redirect followed)');
      assert.equal(failing.calls.byHost['api.resend.com'], undefined);
    } finally {
      await failing.dispose();
    }
  });
}

test('sponsor sign-up: neither stored nor mailed is a 500 that names the address', async () => {
  // No table in this database and Postmark failing: nothing could keep the sign-up.
  const broken = await startTestWorker({
    secrets: SECRETS,
    d1: ['node_modules/@phonicscore/astro-kit/worker/schema.sql'],
    outbound: { [POSTMARK.HOST]: async () => Response.json({ ErrorCode: 0, Message: 'down' }, { status: 503 }) },
  });
  try {
    const res = await broken.request('/api/sponsor-signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': '198.51.100.21' },
      data: new URLSearchParams(signUp()).toString(),
    });
    assert.equal(res.status, 500);
    assert.match(res.body, /support@opensheetmusicdisplay\.org/);
  } finally {
    await broken.dispose();
  }
});

test('sponsor sign-up: the sixth sign-up from one address in ten minutes waits', async () => {
  const ip = '198.51.100.7';
  for (let i = 1; i <= 5; i++) {
    const res = await post(signUp({ github: `rate-${i}` }), ip);
    assert.equal(res.headers.location, SENT, `sign-up ${i}`);
  }
  const before = await snapshot();
  const res = await post(signUp({ github: 'rate-6' }), ip);
  assert.equal(res.status, 303);
  assert.equal(res.headers.location, `${FORM}?error=rate`);
  assert.equal(site.calls.mail.length, before.mail);
  assert.equal((await rows()).length, before.rows);
  // Another address still gets through.
  assert.equal((await post(signUp({ github: 'rate-7' }), '198.51.100.8')).headers.location, SENT);
});

test('sponsor sign-up: every request that reaches the database clears IPs older than ten minutes', async () => {
  const seed = (github, age, ip) =>
    site.d1(`INSERT INTO sponsor_signups (created_at, github, email, ip, mail_sent) VALUES (datetime('now', '${age}'), '${github}', 'x@example.com', '${ip}', 1)`);
  const ipOf = async (github) => (await site.d1(`SELECT ip FROM sponsor_signups WHERE github = '${github}'`))[0].ip;

  // A rate-limited request reaches the database too, and clears.
  await seed('old-a', '-11 minutes', '192.0.2.240');
  await seed('new-a', '-9 minutes', '192.0.2.241');
  const limited = '198.51.100.99';
  for (let i = 0; i < 5; i++) await seed(`limit-${i}`, '-1 minute', limited);
  assert.equal((await post(signUp({ github: 'limited-one' }), limited)).headers.location, `${FORM}?error=rate`);
  assert.equal(await ipOf('old-a'), null);
  assert.equal(await ipOf('new-a'), '192.0.2.241', 'still inside the window');

  // A sign-up clears too.
  await seed('old-b', '-2 days', '192.0.2.242');
  assert.equal((await post(signUp({ github: 'clears-ips' }))).headers.location, SENT);
  assert.equal(await ipOf('old-b'), null);

  // A request turned away before the database (no token, Turnstile says no) clears nothing.
  await seed('old-c', '-1 hour', '192.0.2.243');
  assert.equal((await post(signUp({ 'cf-turnstile-response': '' }))).headers.location, `${FORM}?error=turnstile`);
  assert.equal(await ipOf('old-c'), '192.0.2.243');
});

// A multipart part with a filename arrives as a File, whose toString() is "[object File]". Such
// a part must count as empty, like a missing field.
const run = promisify(execFile);
async function postMultipart(fields, fileFields) {
  const dir = mkdtempSync(path.join(tmpdir(), 'osmd-signup-'));
  const file = path.join(dir, 'part.txt');
  writeFileSync(file, 'file content');
  try {
    const args = ['-s', '-S', '-i', '-H', 'CF-Connecting-IP: 192.0.2.' + nextIp++];
    for (const [k, v] of Object.entries(fields)) if (!fileFields.includes(k)) args.push('--form-string', `${k}=${v}`);
    for (const k of fileFields) args.push('-F', `${k}=@${file};filename=part.txt`);
    args.push(`${site.base}/api/sponsor-signup`);
    const { stdout } = await run('curl', args);
    const status = Number(stdout.split(' ')[1]);
    const location = /\r\nlocation: ([^\r]+)/i.exec(stdout)?.[1];
    return { status, location };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('sponsor sign-up: multipart with text fields works like a urlencoded form', async () => {
  const res = await postMultipart(signUp({ github: 'multi-part' }), []);
  assert.equal(res.location, SENT);
  assert.equal((await rows())[0].github, 'multi-part');
});

for (const [field, location, stored] of [
  ['cf-turnstile-response', `${FORM}?error=turnstile`, null],
  ['github', `${FORM}?error=github`, null],
  ['email', `${FORM}?error=email`, null],
  ['discord', SENT, { github: 'file-discord', discord: '' }],
  [HONEYPOT, SENT, { github: 'file-honeypot', discord: 'ada.l' }],
]) {
  test(`sponsor sign-up: ${field} as a file part counts as empty`, async () => {
    const before = await snapshot();
    const github = stored?.github ?? 'file-part';
    const res = await postMultipart(signUp({ github }), [field]);
    assert.equal(res.status, 303);
    assert.equal(res.location, location);
    if (field === 'cf-turnstile-response') assert.equal(site.calls.turnstile.length, before.turnstile, 'Turnstile unasked');
    if (stored) {
      // An empty honeypot: a real sign-up, stored, with the file part read as nothing.
      const [row] = await rows();
      assert.deepEqual({ github: row.github, discord: row.discord }, stored);
      assert.equal(site.calls.mail.length, before.mail + 1);
    } else {
      assert.deepEqual(await snapshot(), { ...before, turnstile: site.calls.turnstile.length });
      assert.equal(site.calls.mail.length, before.mail);
    }
  });
}

test('sponsor sign-up: without the DB binding a valid sign-up is refused with a 503', async () => {
  const noDb = await startTestWorker({ secrets: SECRETS, bindings: { DB: { type: 'plain_text', value: '' } } });
  try {
    const res = await noDb.request('/api/sponsor-signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'CF-Connecting-IP': '198.51.100.30' },
      data: new URLSearchParams(signUp()).toString(),
    });
    assert.equal(res.status, 503);
    assert.match(res.body, /support@opensheetmusicdisplay\.org/);
    assert.equal(noDb.calls.mail.length, 0);
    assert.equal(noDb.calls.turnstile.length, 0);
  } finally {
    await noDb.dispose();
  }
});

test('sponsor sign-up: the form page and its thank-you page are there', async () => {
  const form = await site.request(FORM);
  assert.equal(form.status, 200);
  assert.match(form.body, /action="\/api\/sponsor-signup"/);
  assert.equal((await site.request(SENT)).status, 200);
});

// The periods /privacy-policy/ states: the IP address only for the rate limit's ten minutes (the
// hourly run clears it even when no other sign-up comes), the sign-up for 30 days.
test('sponsor sign-up: the hourly cron takes the IP address off sign-ups after ten minutes and deletes sign-ups after 30 days', async () => {
  // A Worker of its own with the whole database, as in production: the Cron Trigger's handler,
  // and console.log lines in its logs.
  const cron = await startTestWorker({
    d1: ['node_modules/@phonicscore/astro-kit/worker/schema.sql', 'worker/sponsor-signups.sql'],
    scheduled: true,
    logLevel: 'log',
  });
  try {
    const seed = (github, age, ip) =>
      cron.d1(`INSERT INTO sponsor_signups (created_at, github, email, ip, mail_sent) VALUES (datetime('now', '${age}'), '${github}', '${github}@example.com', '${ip}', 1)`);
    await seed('just-now', '-5 minutes', '192.0.2.71');
    await seed('an-hour', '-1 hour', '192.0.2.72');
    await seed('a-month', '-31 days', '192.0.2.73');

    const from = cron.logs.length;
    const res = await cron.scheduled();
    assert.equal(res.status, 200);
    const lines = () => cron.logs.slice(from).join('\n');
    for (let i = 0; i < 100 && !/sponsor-cleanup:/.test(lines()); i++) await new Promise((r) => setTimeout(r, 100));
    assert.match(lines(), /sponsor-cleanup: 2 IP addresses removed \(older than 10 minutes\); 1 sign-ups deleted \(older than 30 days\)/);
    assert.deepEqual(await cron.d1('SELECT github, ip FROM sponsor_signups ORDER BY id'), [
      { github: 'just-now', ip: '192.0.2.71' },
      { github: 'an-hour', ip: null },
    ]);
    assert.doesNotMatch(lines(), /@example\.com|192\.0\.2\./, 'no address in the logs');
  } finally {
    await cron.dispose();
  }
});

// The form's language (a hidden `locale` field on every page but the English one): the answers
// go to that language's form and thank-you page where the language has them (src/i18n/pages.mjs),
// else to the English ones.
test('sponsor sign-up: the answers come back in the form\'s language', async () => {
  const { localizePath, locales, defaultLocale, hasPage } = await import('../src/i18n/locales.ts');
  for (const l of locales.filter((x) => x !== defaultLocale)) {
    const form = localizePath(FORM, l);
    const sent = localizePath(SENT, l);
    assert.equal(form === FORM, !hasPage(FORM, l), `${l}: the form's address follows the files`);
    assert.equal((await post(signUp({ locale: l, github: '-bad-' }))).headers.location, `${form}?error=github`, l);
    assert.equal((await post(signUp({ locale: l, 'cf-turnstile-response': undefined }))).headers.location, `${form}?error=turnstile`, l);
    assert.equal((await post(signUp({ locale: l, [HONEYPOT]: 'bot' }))).headers.location, sent, l);
  }
  const translated = locales.find((l) => l !== defaultLocale && hasPage(SENT, l));
  if (translated) {
    const res = await post(signUp({ locale: translated, email: `${translated}@example.com` }));
    assert.equal(res.headers.location, `/${translated}${SENT}`, `a sign-up from /${translated}/ thanks in ${translated}`);
  }
  assert.equal((await post(signUp({ locale: 'xx', github: '-bad-' }))).headers.location, `${FORM}?error=github`, 'an unknown language falls back to English');
});
