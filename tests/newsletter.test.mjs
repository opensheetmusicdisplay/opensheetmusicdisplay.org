// The newsletter (worker/routes/newsletter.ts, the kit's createNewsletter): POST /api/newsletter
// against a Tarvent mock, the hourly cron's two log lines, the rate limit, the confirmed page in
// every language with the language redirect that sends visitors there, and the footer's form
// with its confirm dialog. Sign-ups ask for JSON, as the form's script does: since astro-kit
// 1.23.0 a post without `Accept: application/json` (the form posted without its script, or a
// bot) gets a quiet ok and signs nobody up.
// The kit's own test/newsletter.test.mjs covers the reminder, the cleanup and every answer in
// depth; this file proves the site wires them up: route, vars, secret, binding, scheduled handler.
// TARVENT_ACCOUNT_ID and TARVENT_AUDIENCE_ID live on the Worker, not in wrangler.jsonc
// (`keep_vars` there): the tests hand in made-up ones.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { startTestWorker, BROWSER } from './helpers/worker.mjs';
import { locales, defaultLocale, localizePath } from '../src/i18n/locales.ts';

const ACCOUNT = 'tarvent-test-account';
const AUDIENCE = 'tarvent-test-audience';
/** The two Tarvent ids as the Worker has them: plain variables. */
const IDS = {
  TARVENT_ACCOUNT_ID: { type: 'plain_text', value: ACCOUNT },
  TARVENT_AUDIENCE_ID: { type: 'plain_text', value: AUDIENCE },
};
const KEY = 'tarvent-test-key-not-a-key';
const TARVENT = 'api.tarvent.com';

/** What reached the Tarvent mock: one entry per GraphQL request. */
const tarvent = [];
const mock = async (req) => {
  const body = await req.json();
  tarvent.push({ key: req.headers.get('x-api-key'), account: req.headers.get('account'), query: body.query, variables: body.variables });
  if (/createContact/.test(body.query)) return Response.json({ data: { createContact: { id: '1' } } });
  if (/contacts\(/.test(body.query)) {
    return Response.json({ data: { contacts: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [] } } });
  }
  return Response.json({ errors: [{ message: 'not mocked in this test' }] });
};

let site;
// logLevel "log": the cron's two lines are console.log lines.
before(async () => (site = await startTestWorker({ secrets: { TARVENT_API_KEY: KEY }, bindings: IDS, outbound: { [TARVENT]: mock }, scheduled: true, logLevel: 'log' })));
after(() => site?.dispose());

let ip = 10;
/** A sign-up from the site's own page, each from its own address unless one is given. */
const signUp = (fields, { from = site.base, address = `192.0.2.${ip++}` } = {}) =>
  site.request('/api/newsletter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
      'CF-Connecting-IP': address,
      ...(from ? { Origin: from } : {}),
    },
    data: new URLSearchParams({ website: '', ...fields }).toString(),
  });
const created = () => tarvent.filter((c) => /createContact/.test(c.query));

test('newsletter: a sign-up goes to the "OSMD" audience in Tarvent, with the page\'s language', async () => {
  tarvent.length = 0;
  const res = await signUp({ email: 'ada@example.com', lang: 'de' }, { address: '192.0.2.200' });
  assert.equal(res.status, 200);
  assert.match(res.headers['content-type'], /application\/json/);
  assert.equal(res.headers['cache-control'], 'no-store');
  assert.deepEqual(JSON.parse(res.body), { ok: true });
  const [call, ...more] = created();
  assert.equal(more.length, 0, 'one createContact');
  assert.equal(call.key, KEY);
  assert.equal(call.account, ACCOUNT, 'the account header has no X- prefix');
  assert.equal(call.variables.i.audienceId, AUDIENCE);
  assert.equal(call.variables.i.email, 'ada@example.com');
  assert.equal(call.variables.i.language, 'de');
  assert.equal(call.variables.i.optInIp, '192.0.2.200');
  // A language the site doesn't have is taken as English.
  await signUp({ email: 'bob@example.com', lang: 'xx' });
  assert.equal(created().at(-1).variables.i.language, 'en');
});

test('newsletter: GET answers 405, another site 403, a bad address 400, the honeypot a quiet ok', async () => {
  tarvent.length = 0;
  const get = await site.request('/api/newsletter');
  assert.equal(get.status, 405, 'not the language redirect nor the 404 page');
  assert.equal(get.headers.allow, 'POST');
  const foreign = await signUp({ email: 'ada@example.com', lang: 'en' }, { from: 'https://example.com' });
  assert.equal(foreign.status, 403);
  assert.deepEqual(JSON.parse(foreign.body), { ok: false, error: 'origin' });
  const bad = await signUp({ email: 'not an address', lang: 'en' });
  assert.equal(bad.status, 400);
  assert.deepEqual(JSON.parse(bad.body), { ok: false, error: 'invalid' });
  const bot = await signUp({ email: 'bot@example.com', lang: 'en', website: 'https://spam.example' });
  assert.equal(bot.status, 200);
  assert.deepEqual(JSON.parse(bot.body), { ok: true });
  assert.equal(tarvent.length, 0, 'none of them reached Tarvent');
});

test('newsletter: a post that does not ask for JSON gets a quiet ok, one log line, and reaches nobody', async () => {
  // What the form posted without its script sends, and what the bot sign-ups looked like.
  tarvent.length = 0;
  const from = site.logs.length;
  const res = await site.request('/api/newsletter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'CF-Connecting-IP': `192.0.2.${ip++}`,
      Origin: site.base,
    },
    data: new URLSearchParams({ website: '', email: 'ada@example.com', lang: 'en' }).toString(),
  });
  assert.equal(res.status, 200);
  assert.deepEqual(JSON.parse(res.body), { ok: true });
  const dropped = () => site.logs.slice(from).filter((line) => line.includes("newsletter: dropped a sign-up that did not come from the form's script"));
  for (let i = 0; i < 20 && dropped().length === 0; i++) await new Promise((r) => setTimeout(r, 100));
  assert.equal(dropped().length, 1, 'one log line');
  assert.equal(tarvent.length, 0, 'nothing reached Tarvent');
});

test('newsletter: five sign-ups a minute per address (NEWSLETTER_LIMIT), the sixth answers 429', async () => {
  const address = '198.51.100.7';
  const answers = [];
  for (let i = 0; i < 6; i++) answers.push((await signUp({ email: `r${i}@example.com`, lang: 'en' }, { address })).status);
  assert.deepEqual(answers.slice(0, 5), [200, 200, 200, 200, 200]);
  assert.equal(answers[5], 429);
});

test('newsletter: the hourly cron runs the reminder and the cleanup, one log line each', async () => {
  tarvent.length = 0;
  const from = site.logs.length;
  const res = await site.scheduled();
  assert.equal(res.status, 200);
  const lines = () => site.logs.slice(from).join('\n');
  for (let i = 0; i < 100 && !(/doi-reminder:/.test(lines()) && /doi-cleanup:/.test(lines())); i++) {
    await new Promise((r) => setTimeout(r, 100));
  }
  assert.match(lines(), /doi-reminder: sign-ups \S+ to \S+: none unconfirmed/);
  assert.match(lines(), /doi-cleanup: unconfirmed sign-ups before \S+: none/);
  const reads = tarvent.filter((c) => /contacts\(/.test(c.query));
  assert.equal(reads.length, 2, 'one read for the reminder, one for the cleanup');
  for (const r of reads) assert.equal(r.variables.i.audienceId, AUDIENCE);
  assert.ok(!tarvent.some((c) => /resendDoiEmail|addContactTag|deleteContact/.test(c.query)), 'nobody to remind or delete');
});

test('newsletter: without TARVENT_API_KEY the form answers 503 and nothing is sent', async () => {
  const bare = await startTestWorker({ bindings: IDS, outbound: { [TARVENT]: mock } });
  try {
    tarvent.length = 0;
    const res = await bare.request('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json', Origin: bare.base },
      data: 'email=ada%40example.com&lang=en&website=',
    });
    assert.equal(res.status, 503);
    assert.deepEqual(JSON.parse(res.body), { ok: false, error: 'failed' });
    assert.equal(tarvent.length, 0);
  } finally {
    await bare.dispose();
  }
});

test('newsletter: without the two Tarvent ids the form answers 503, logs one line, and nothing is sent', async () => {
  // What a deploy that lost TARVENT_ACCOUNT_ID or TARVENT_AUDIENCE_ID on the Worker looks like.
  const bare = await startTestWorker({ secrets: { TARVENT_API_KEY: KEY }, outbound: { [TARVENT]: mock } });
  try {
    tarvent.length = 0;
    const res = await bare.request('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json', Origin: bare.base },
      data: 'email=ada%40example.com&lang=en&website=',
    });
    assert.equal(res.status, 503);
    assert.deepEqual(JSON.parse(res.body), { ok: false, error: 'failed' });
    assert.equal(tarvent.length, 0);
    const missing = () => bare.logs.filter((line) => line.includes('newsletter: TARVENT_API_KEY or the Tarvent ids missing'));
    for (let i = 0; i < 20 && missing().length === 0; i++) await new Promise((r) => setTimeout(r, 100));
    assert.equal(missing().length, 1, 'exactly one error line');
  } finally {
    await bare.dispose();
  }
});

test('newsletter: with TURNSTILE_SECRET_KEY (the two forms need it) a sign-up needs a passed check', async () => {
  // The kit reads the same secret for the newsletter, so the form has to carry the site key (below).
  const guarded = await startTestWorker({
    secrets: { TARVENT_API_KEY: KEY, TURNSTILE_SECRET_KEY: 'test' },
    bindings: IDS,
    outbound: { [TARVENT]: mock, 'challenges.cloudflare.com': async (req) => Response.json({ success: (await req.text()).includes('passed') }) },
  });
  const post = async (token) => {
    const res = await guarded.request('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json', Origin: guarded.base, 'CF-Connecting-IP': `192.0.2.${ip++}` },
      data: new URLSearchParams({ email: 'ada@example.com', lang: 'en', website: '', ...(token ? { 'cf-turnstile-response': token } : {}) }).toString(),
    });
    return [res.status, JSON.parse(res.body)];
  };
  try {
    tarvent.length = 0;
    assert.deepEqual(await post(), [403, { ok: false, error: 'challenge' }]);
    assert.deepEqual(await post('refused'), [403, { ok: false, error: 'challenge' }]);
    assert.equal(tarvent.length, 0, 'nothing reached Tarvent');
    assert.deepEqual(await post('passed'), [200, { ok: true }]);
    assert.equal(created().length, 1);
  } finally {
    await guarded.dispose();
  }
});

const dist = new URL('../dist/', import.meta.url);
const html = (path) => readFileSync(new URL(`.${path}index.html`, dist), 'utf8');

test('newsletter: the confirmed page in every language, noindex, without the sign-up form', () => {
  for (const l of locales) {
    const path = localizePath('/newsletter/confirmed/', l);
    assert.equal(path, l === defaultLocale ? '/newsletter/confirmed/' : `/${l}/newsletter/confirmed/`);
    assert.ok(existsSync(new URL(`.${path}index.html`, dist)), `${path} is built`);
    const doc = html(path);
    assert.match(doc, /<meta name="robots" content="noindex/, `${path} is noindex`);
    assert.doesNotMatch(doc, /data-newsletter/, `${path} has no sign-up form`);
    assert.match(doc, new RegExp(`href="${localizePath('/', l)}"[^>]*class="btn btn-primary`), `${path} leads home in its language`);
  }
  const sitemap = readFileSync(new URL('sitemap-0.xml', dist), 'utf8');
  assert.doesNotMatch(sitemap, /newsletter\/confirmed/, 'out of the sitemap');
});

test('newsletter: the footer form on the pages, in their language, posting to /api/newsletter', () => {
  /** A piece of the confirm dialog's button in each language checked here. */
  const dialogButton = { en: 'check my inbox and spam folder', de: 'im Posteingang und im Spam-Ordner nach', ja: '受信トレイと迷惑メールフォルダを確認します' };
  for (const [path, lang] of [['/', 'en'], ['/de/', 'de'], ['/ja/community/', 'ja'], ['/docs/', 'en'], ['/compare/', 'en']]) {
    const doc = html(path);
    const form = doc.match(/<form[^>]*data-newsletter[^>]*>/)?.[0];
    assert.ok(form, `${path} has the form`);
    assert.match(form, /action="\/api\/newsletter"/);
    assert.match(form, new RegExp(`data-lang="${lang}"`), `${path} signs up in ${lang}`);
    assert.match(doc, /id="newsletter-signup"/);
    assert.match(doc, /newsletter@email\.opensheetmusicdisplay\.org/, `${path} names the sender in the notice`);
    const dialog = doc.match(/<dialog[^>]*data-newsletter-dialog[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(dialog, `${path} has the confirm dialog`);
    assert.ok(dialog.includes(dialogButton[lang]), `${path}: the dialog's button in ${lang}`);
  }
  // The community page's newsletter card links down to the form.
  for (const path of ['/community/', '/de/community/']) assert.match(html(path), /href="#newsletter-signup"/, path);
});

// Without the site key the Worker refuses every sign-up (the TURNSTILE_SECRET_KEY test above). The key
// is in the build only when PUBLIC_TURNSTILE_SITE_KEY is set, as for the custom development form.
test('newsletter: the footer form carries the site key of the custom development form', (t) => {
  const key = html('/custom-development/').match(/data-site-key="([^"]+)"/)?.[1];
  if (!key) return t.skip('this build has no Turnstile site key');
  for (const path of ['/', '/de/', '/ja/community/', '/docs/', '/compare/']) {
    const doc = html(path);
    assert.equal(doc.match(/<form[^>]*data-newsletter[^>]*>/)?.[0].match(/data-turnstile-sitekey="([^"]*)"/)?.[1], key, path);
    assert.match(doc, /data-newsletter-turnstile/, `${path} has room for the widget`);
  }
});

test('newsletter: a visitor from the confirm link goes to the confirmed page in their language', async () => {
  // Tarvent's redirect arrives from another site: the language redirect applies.
  const crossSite = { 'Sec-Fetch-Site': 'cross-site' };
  const byBrowser = await site.request('/newsletter/confirmed/', { ua: BROWSER, headers: { ...crossSite, 'Accept-Language': 'de-AT,de;q=0.9,en;q=0.5' } });
  assert.equal(byBrowser.status, 302);
  assert.equal(byBrowser.headers.location, '/de/newsletter/confirmed/');
  const byCookie = await site.request('/newsletter/confirmed/', { ua: BROWSER, headers: { ...crossSite, Cookie: 'lang=ja', 'Accept-Language': 'en' } });
  assert.equal(byCookie.status, 302);
  assert.equal(byCookie.headers.location, '/ja/newsletter/confirmed/');
  const english = await site.request('/newsletter/confirmed/', { ua: BROWSER, headers: { ...crossSite, 'Accept-Language': 'en-US,en' } });
  assert.equal(english.status, 200);
  for (const l of locales.filter((x) => x !== defaultLocale)) {
    assert.equal((await site.request(`/${l}/newsletter/confirmed/`)).status, 200, l);
  }
});
