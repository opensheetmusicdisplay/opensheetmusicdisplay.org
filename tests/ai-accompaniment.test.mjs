// /demos/ai-accompaniment/ (worker/routes/ai-accompaniment.ts): HTTPS, the login and its guard,
// the daily limits in a local D1, the same-origin and size rules, redaction, and whole generations
// against MOCK providers. Every request the Worker makes goes to the mocks below
// (tests/helpers/worker.mjs answers anything else with 599): no test ever reaches Runware, Mureka
// or kie.ai, which would cost money.
//
// The demo has two switches (src/switches.mjs for the build, the Worker variable AI_DEMO): every
// Worker here but the switched-off ones runs with AI_DEMO "on". The page itself is built only while
// the build switch is on, so the login cases use it then, and the demo's script (in every build,
// behind the same login) while it is off; what the page alone shows is checked only when it is there.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { startTestWorker } from './helpers/worker.mjs';
import { switches } from '../src/switches.mjs';

const USER = 'tester';
const PASSWORD = 'test-password-not-real';
const KEYS = { RUNWARE_API_KEY: 'rw-test-key-not-real', MUREKA_API_KEY: 'mu-test-key-not-real', KIE_API_KEY: 'kie-test-key-not-real' };
const SECRETS = {
  AI_DEMO: 'on',
  AI_DEMO_USER: USER,
  AI_DEMO_PASSWORD: PASSWORD,
  ...KEYS,
  // Small limits so the tests reach them.
  AI_DEMO_VISITOR_PER_DAY: '2',
  AI_DEMO_TOTAL_PER_DAY: '100',
  AI_DEMO_LOGIN_FAILURES_PER_HOUR: '3',
  AI_DEMO_MAX_UPLOAD_BYTES: '4096',
  AI_DEMO_PROVIDER_TIMEOUT_MS: '1500',
};
const basic = (user, password) => `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`;
const AUTH = basic(USER, PASSWORD);
const BASE = '/demos/ai-accompaniment';
/** What the login cases ask for: the page while it is built, else the demo's script. */
const PAGE_BUILT = switches.aiDemo;
const PAGE = PAGE_BUILT ? `${BASE}/` : `${BASE}/demo.js`;
const MP3 = `ID3${'a'.repeat(600)}`; // passes the MP3 check; the mocks never decode it
const AUDIO = `ID3 mock backing track ${'b'.repeat(300)}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = () => new Date().toISOString().slice(0, 10);

// ---- the mock providers, switched by `mock.*` ----
const mock = { runware: 'ok', runwarePoll: 'ok', runwareFile: 'audio', mureka: 'ok', kie: 'ok', bodies: [], auth: [] };
const record = (req) => mock.auth.push(req.headers.get('authorization'));
const audio = () => new Response(AUDIO, { headers: { 'Content-Type': 'audio/mpeg' } });
/** A message from a service with a key starting at character 150: across the old 160-character cut. */
const KEY_ACROSS_CUT = `${'x'.repeat(150)}${KEYS.RUNWARE_API_KEY} tail`;
const outbound = {
  'api.runware.ai': async (req) => {
    record(req);
    const [task] = await req.json();
    mock.bodies.push(task);
    if (task.taskType === 'audioInference') {
      switch (mock.runware) {
        case 'reject':
          return Response.json({ errors: [{ code: 'invalidApiKey', message: `Invalid API key ${KEYS.RUNWARE_API_KEY}` }] }, { status: 401 });
        case 'reject-long':
          return Response.json({ errors: [{ message: KEY_ACROSS_CUT }] }, { status: 400 });
        case 'reject-login':
          return Response.json({ errors: [{ message: `echo ${AUTH.slice(6)}` }] }, { status: 400 });
        case 'hang':
          await sleep(4000);
          break;
        case 'http500':
          return new Response('upstream broke', { status: 500 });
        case 'netfail':
          throw new Error('connection reset');
      }
      return Response.json({ data: [{ taskType: 'audioInference', taskUUID: task.taskUUID }] });
    }
    // getResponse
    switch (mock.runwarePoll) {
      case 'pending':
        return Response.json({ errors: [{ message: 'Task is still processing' }] });
      case 'http500':
        return new Response('oops', { status: 500 });
      case 'key-error':
        return Response.json({ errors: [{ message: KEY_ACROSS_CUT }] });
      case 'key-stage':
        return Response.json({ data: [{ taskUUID: task.taskUUID, status: KEYS.RUNWARE_API_KEY }] });
    }
    return Response.json({ data: [{ taskUUID: task.taskUUID, audioURL: `https://am.runware.ai/${mock.runwareFile}/take.mp3` }] });
  },
  'am.runware.ai': async (req) => {
    const kind = new URL(req.url).pathname.split('/')[1];
    if (kind === 'redirect-evil') return new Response(null, { status: 302, headers: { Location: 'https://evil.example/steal.mp3' } });
    if (kind === 'loop') return new Response(null, { status: 302, headers: { Location: 'https://am.runware.ai/loop/again.mp3' } });
    if (kind === 'html') return new Response('<html>not audio</html>', { headers: { 'Content-Type': 'text/html' } });
    const big = 31 * 1024 * 1024;
    if (kind === 'huge') return new Response(Buffer.alloc(big), { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(big) } });
    if (kind === 'huge-stream') {
      // No length: the Worker can only cut the stream once 30 MB have passed.
      let sent = 0;
      const stream = new ReadableStream({
        pull(controller) {
          if (sent >= big) return controller.close();
          controller.enqueue(new Uint8Array(1024 * 1024));
          sent += 1024 * 1024;
        },
      });
      return new Response(stream, { headers: { 'Content-Type': 'audio/mpeg' } });
    }
    return audio();
  },
  'api.mureka.ai': async (req) => {
    record(req);
    const path = new URL(req.url).pathname;
    if (path === '/v1/files/upload') {
      if (mock.mureka === 'refuse') return Response.json({ error: { message: 'file type not allowed' } }, { status: 400 });
      const form = await req.formData();
      mock.bodies.push({ mureka: 'upload', purpose: form.get('purpose'), size: form.get('file').size, type: form.get('file').type });
      return Response.json({ id: 'upload-1', purpose: 'audio' });
    }
    if (path === '/v1/track/generate') {
      mock.bodies.push(await req.json());
      return Response.json({ id: 'mureka-task-1', status: 'queued' });
    }
    if (path === '/v1/song/query/mureka-task-1') return Response.json({ id: 'mureka-task-1', status: 'succeeded', choices: [{ url: 'https://cdn.mureka.ai/m/take.mp3', duration: 12000 }] });
    return new Response('not found', { status: 404 });
  },
  'cdn.mureka.ai': async () => audio(),
  'kieai.redpandaai.co': async (req) => {
    record(req);
    if (mock.kie === 'upload-refuse') return Response.json({ code: 401, msg: 'You do not have access permissions' });
    const body = await req.json();
    mock.bodies.push({ kie: 'upload', uploadPath: body.uploadPath, starts: body.base64Data.slice(0, 23) });
    return Response.json({ success: true, code: 200, data: { downloadUrl: 'https://tempfile.redpandaai.co/osmd-ai-demo/in.mp3' } });
  },
  'api.kie.ai': async (req) => {
    record(req);
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/v1/generate/record-info')) {
      if (mock.kie === 'poll-key-note') return Response.json({ code: 500, msg: `internal error near ${KEYS.KIE_API_KEY}` });
      return Response.json({
        code: 200,
        data: {
          taskId: url.searchParams.get('taskId'),
          status: 'SUCCESS',
          response: { sunoData: [{ audioUrl: 'https://tempfile.aiquickdraw.com/s/one.mp3', duration: 12.4 }, { audioUrl: 'https://evil.example/two.mp3', duration: 11.9 }] },
        },
      });
    }
    if (mock.kie === 'generate-refuse') return Response.json({ code: 422, msg: 'tags is required' });
    mock.bodies.push({ kie: url.pathname, ...(await req.json()) });
    return Response.json({ code: 200, msg: 'success', data: { taskId: 'kie-task-1' } });
  },
  'tempfile.aiquickdraw.com': async () => audio(),
  'evil.example': async () => audio(),
};

const D1 = ['node_modules/@phonicscore/astro-kit/worker/schema.sql', 'worker/ai-schema.sql'];
let site;
before(async () => {
  site = await startTestWorker({ secrets: SECRETS, outbound, d1: D1 });
});
after(() => site?.dispose());

/** A request as the demo page makes it: logged in, same-origin, from `ip`. */
const req = (path, { ip = '192.0.2.1', method = 'GET', headers = {}, data } = {}) =>
  site.request(`${BASE}${path}`, {
    method,
    data,
    headers: {
      Authorization: AUTH,
      'CF-Connecting-IP': ip,
      'Sec-Fetch-Site': 'same-origin',
      ...(method === 'POST' ? { Origin: new URL(site.base).origin, 'Content-Type': 'audio/mpeg' } : {}),
      ...headers,
    },
  });
const startJob = (model, ip, extra = '') => req(`/api/jobs?model=${model}${extra}`, { method: 'POST', ip, data: MP3 });
const body = (res) => JSON.parse(res.body);
const otherCalls = () => site.calls.other.length;
const calls = (host) => (site.calls.byHost[host] ?? []).length;
const hosts = () => Object.values(site.calls.byHost).reduce((n, list) => n + list.length, 0);
const used = async (ip) => body(await req('/api/limits', { ip })).visitor.used;
const noKey = (text) => {
  for (const key of Object.values(KEYS)) {
    assert.ok(!text.includes(key), 'a key came back');
    assert.ok(!text.includes(key.slice(0, 10)), 'the start of a key came back');
  }
  assert.ok(!text.includes(AUTH.slice(6, 20)), 'the base64 login came back');
};

/** Polls until the job leaves "running" (the Worker asks the service at most every 4 s). */
async function finish(id, ip) {
  for (let i = 0; i < 6; i++) {
    const res = await req(`/api/jobs/${id}`, { ip });
    assert.equal(res.status, 200);
    const job = body(res);
    if (job.status !== 'running') return job;
    await sleep(4200);
  }
  throw new Error('job did not finish');
}

/**
 * Runs `fn` against a Worker of its own with these bindings instead of SECRETS (`site` and every
 * helper above point at it meanwhile), with an empty D1 and calls counted from zero. Restarting
 * the shared Worker with other secrets (setSecrets) raced: the restarted Worker could still answer
 * with the old ones, and the case failed now and then.
 */
async function withSecrets(secrets, fn) {
  const shared = site;
  site = await startTestWorker({ secrets, outbound, d1: D1 });
  try {
    await fn();
  } finally {
    await site.dispose();
    site = shared;
  }
}

/** Runs `fn` with mock switches set, then back to normal. */
async function withMock(settings, fn) {
  Object.assign(mock, settings);
  try {
    await fn();
  } finally {
    Object.assign(mock, { runware: 'ok', runwarePoll: 'ok', runwareFile: 'audio', mureka: 'ok', kie: 'ok' });
  }
}

// ---- closed, https, login ----

test('ai demo: without both login secrets (or without the database) everything answers 503, nothing is called or stored', async () => {
  /** Nothing went to a service or anywhere else, and no job was stored. */
  const untouched = async (what) => {
    assert.equal(hosts(), 0, what);
    assert.equal(otherCalls(), 0, what);
    assert.deepEqual(await site.d1('SELECT COUNT(*) AS n FROM ai_demo_jobs'), [{ n: 0 }], what);
  };
  await withSecrets({ AI_DEMO: 'on', ...KEYS }, async () => {
    for (const path of ['/', '/demo.js', '/lame.min.js', '/api/limits']) {
      const res = await req(path);
      assert.equal(res.status, 503, path);
      assert.equal(res.headers['cache-control'], 'no-store');
    }
    assert.equal((await startJob('ace-turbo', '192.0.2.200')).status, 503);
    await untouched('no login');
  });
  for (const [what, secrets] of [
    ['user only', { ...SECRETS, AI_DEMO_PASSWORD: '' }],
    ['password only', { ...SECRETS, AI_DEMO_USER: '' }],
    ['no database', { ...SECRETS, DB: '' }],
  ]) {
    await withSecrets(secrets, async () => {
      assert.equal((await req('/')).status, 503, what);
      assert.equal((await startJob('ace-turbo', '192.0.2.200')).status, 503, what);
      await untouched(what);
    });
  }
});

test('ai demo: plain http is sent to https (GET, HEAD) or refused, before any login is asked for', async () => {
  const page = await site.request(`${BASE}/`, { headers: { Host: 'opensheetmusicdisplay.org', Authorization: AUTH } });
  assert.equal(page.status, 308);
  // The Worker answers https://…; wrangler's local proxy rewrites a Location on the request's own
  // host to its upstream scheme (http), so locally only host and path can be checked.
  assert.match(page.headers.location, /^https?:\/\/opensheetmusicdisplay\.org\/demos\/ai-accompaniment\/$/);
  assert.equal(page.headers['www-authenticate'], undefined);
  assert.match(page.headers['strict-transport-security'], /max-age=31536000/);
  const head = await site.request(`${BASE}/demo.js`, { method: 'HEAD', headers: { Host: 'opensheetmusicdisplay.org' } });
  assert.equal(head.status, 308);
  const post = await site.request(`${BASE}/api/jobs?model=ace-turbo`, { method: 'POST', data: MP3, headers: { Host: 'opensheetmusicdisplay.org', 'Content-Type': 'audio/mpeg' } });
  assert.equal(post.status, 403);
  assert.equal(post.headers['www-authenticate'], undefined);
  // Local runs stay on http.
  assert.equal((await site.request(PAGE, { headers: { Authorization: AUTH } })).status, 200);
});

test('ai demo: the page and its files ask for the login, also under odd spellings', async () => {
  for (const path of [`${BASE}/`, `${BASE}`, `${BASE}/demo.js`, `${BASE}/lame.min.js`, `${BASE}/LICENSE.txt`, `${BASE}/api/limits`,
    `//demos/ai-accompaniment/demo.js`, `/demos/AI-Accompaniment/demo.js`, `/demos/ai%2Daccompaniment/demo.js`, `/demos%2Fai-accompaniment/demo.js`]) {
    const res = await site.request(path, { headers: { 'CF-Connecting-IP': '192.0.2.2' } });
    assert.equal(res.status, 401, path);
    assert.match(res.headers['www-authenticate'], /^Basic realm="OSMD AI accompaniment demo"/);
    assert.equal(res.headers['cache-control'], 'no-store');
    assert.doesNotMatch(res.body, /OSMD Extended|data-ai-demo/);
  }
});

test('ai demo: a wrong login is refused, the right one opens the page, never cached and noindex; HEAD works', async () => {
  const wrong = [basic(USER, 'wrong'), basic('someone', PASSWORD), basic(USER, `${PASSWORD}x`), basic(USER, ''), 'Basic !!!', 'Bearer abc'];
  for (const [i, auth] of wrong.entries()) {
    const res = await site.request(PAGE, { headers: { Authorization: auth, 'CF-Connecting-IP': `192.0.2.${100 + i}` } });
    assert.equal(res.status, 401, auth);
    assert.doesNotMatch(res.body, /data-ai-demo/);
  }
  const ok = await site.request(PAGE, { headers: { Authorization: AUTH, 'CF-Connecting-IP': '192.0.2.4' } });
  assert.equal(ok.status, 200);
  if (PAGE_BUILT) {
    assert.match(ok.body, /data-ai-demo/);
    assert.match(ok.body, /src="\/demos\/ai-accompaniment\/demo\.js"/);
  } else {
    assert.match(ok.headers['content-type'], /javascript/);
  }
  assert.equal(ok.headers['cache-control'], 'no-store');
  assert.equal(ok.headers['x-robots-tag'], 'noindex, nofollow');
  assert.equal(ok.headers.etag, undefined);
  const script = await site.request(`${BASE}/demo.js`, { headers: { Authorization: AUTH, 'CF-Connecting-IP': '192.0.2.4' } });
  assert.equal(script.status, 200);
  assert.equal(script.headers['cache-control'], 'no-store');
  const head = await site.request(PAGE, { method: 'HEAD', headers: { Authorization: AUTH, 'CF-Connecting-IP': '192.0.2.4' } });
  assert.equal(head.status, 200);
  assert.equal(head.body, '');
  assert.equal((await req('/api/limits', { method: 'HEAD' })).status, 405);
});

test('ai demo: after 3 wrong logins in an hour an address gets 429, even with the right login', async () => {
  const ip = '192.0.2.5';
  for (let i = 0; i < 3; i++) {
    const res = await site.request(PAGE, { headers: { Authorization: basic(USER, `guess-${i}`), 'CF-Connecting-IP': ip } });
    assert.equal(res.status, 401);
  }
  const blocked = await site.request(PAGE, { headers: { Authorization: AUTH, 'CF-Connecting-IP': ip } });
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers['retry-after'], '3600');
  assert.equal((await site.request(PAGE, { headers: { Authorization: AUTH, 'CF-Connecting-IP': '192.0.2.6' } })).status, 200, 'another address');
});

test('ai demo: 25 wrong logins at once get at most 3 answers other than 429', async () => {
  const ip = '192.0.2.30';
  const answers = await Promise.all(
    Array.from({ length: 25 }, (_, i) => site.request(PAGE, { headers: { Authorization: basic(USER, `parallel-${i}`), 'CF-Connecting-IP': ip } })),
  );
  const statuses = answers.map((r) => r.status);
  assert.ok(statuses.filter((s) => s === 401).length <= 3, `401s: ${statuses.join(',')}`);
  assert.equal(statuses.filter((s) => s !== 401 && s !== 429).length, 0, statuses.join(','));
  assert.equal((await site.request(PAGE, { headers: { Authorization: AUTH, 'CF-Connecting-IP': ip } })).status, 429);
});

test('ai demo: right logins at once are not counted as failures', async () => {
  const ip = '192.0.2.31';
  for (let round = 0; round < 3; round++) {
    const answers = await Promise.all([1, 2, 3].map(() => site.request(PAGE, { headers: { Authorization: AUTH, 'CF-Connecting-IP': ip } })));
    assert.deepEqual(answers.map((r) => r.status), [200, 200, 200]);
  }
});

test('ai demo: AI_DEMO_LOGIN_FAILURES_PER_HOUR=0 switches the guard off, it locks nobody out', async () => {
  await withSecrets({ ...SECRETS, AI_DEMO_LOGIN_FAILURES_PER_HOUR: '0' }, async () => {
    const ip = '192.0.2.32';
    for (let i = 0; i < 8; i++) {
      assert.equal((await site.request(PAGE, { headers: { Authorization: basic(USER, `x${i}`), 'CF-Connecting-IP': ip } })).status, 401);
    }
    assert.equal((await site.request(PAGE, { headers: { Authorization: AUTH, 'CF-Connecting-IP': ip } })).status, 200);
  });
});

test('ai demo: addresses are stored as an HMAC keyed with the login, not as a plain hash', async () => {
  const ip = '192.0.2.33';
  await site.request(`${BASE}/`, { headers: { Authorization: basic(USER, 'nope'), 'CF-Connecting-IP': ip } });
  const hour = new Date().toISOString().slice(0, 13);
  const plain = createHash('sha256').update(`${ip}|${hour}`).digest('hex');
  const rows = await site.d1('SELECT visitor FROM ai_demo_login_failures');
  assert.ok(rows.every((r) => /^[0-9a-f]{64}$/.test(r.visitor)));
  assert.ok(!rows.some((r) => r.visitor === plain), 'a plain SHA-256 of IP and hour would be reversible');
  assert.ok(!JSON.stringify(rows).includes(ip));
});

// ---- not a proxy, same-origin, uploads ----

test('ai demo: not an open proxy: the old proxy paths, other methods, odd ids and unknown parameters are refused', async () => {
  const before = hosts();
  for (const path of ['/api/runware-api/v1', '/api/kie-api/api/v1/generate/record-info?taskId=x', '/api/mureka-cdn/x.mp3', '/runware-api/v1', '/api/', '/api/jobs/zzz', '/api/jobs/1234/audio/0', '/api/jobs/00000000-0000-0000-0000-000000000000/audio/12']) {
    const res = await req(path);
    assert.ok([404, 405].includes(res.status), `${path}: ${res.status}`);
  }
  assert.equal((await req('/api/jobs/00000000-0000-0000-0000-000000000000')).status, 404);
  assert.equal((await req('/api/jobs')).status, 405); // GET on the POST-only endpoint
  assert.equal((await req('/api/limits', { method: 'POST', data: 'x' })).status, 405);
  assert.equal((await req('/api/jobs', { method: 'OPTIONS' })).status, 405);
  assert.equal((await req('/', { method: 'POST', data: MP3 })).status, 405);
  assert.equal((await startJob('ace-turbo', '192.0.2.7', '&url=https://evil.example/')).status, 400);
  assert.equal((await startJob('ace-turbo', '192.0.2.7', '&model=mureka-drums')).status, 400);
  assert.equal((await startJob('runware:ace-step@v1.5-base', '192.0.2.7')).status, 400);
  assert.equal((await startJob('ace-turbo', '192.0.2.7', '&bpm=9999')).status, 400);
  assert.equal((await startJob('ace-turbo', '192.0.2.7', '&key=H%20major')).status, 400);
  assert.equal((await startJob('ace-turbo', '192.0.2.7', '&beats=5')).status, 400);
  assert.equal(hosts(), before, 'no provider was called');
  assert.equal(otherCalls(), 0);
});

test('ai demo: same-origin only', async () => {
  const before = hosts();
  assert.equal((await req('/api/jobs?model=ace-turbo', { method: 'POST', data: MP3, headers: { Origin: '' } })).status, 403);
  assert.equal((await req('/api/jobs?model=ace-turbo', { method: 'POST', data: MP3, headers: { Origin: 'https://evil.example' } })).status, 403);
  const crossSite = await req('/api/limits', { headers: { 'Sec-Fetch-Site': 'cross-site' } });
  assert.equal(crossSite.status, 403);
  assert.equal(crossSite.headers['access-control-allow-origin'], undefined);
  assert.equal((await req('/api/limits', { headers: { 'Sec-Fetch-Site': 'same-site' } })).status, 403);
  assert.equal(hosts(), before);
});

test('ai demo: uploads need a length, are size-checked and must be MP3', async () => {
  const before = hosts();
  const big = await req('/api/jobs?model=ace-turbo', { method: 'POST', data: `ID3${'x'.repeat(5000)}`, ip: '192.0.2.8' });
  assert.equal(big.status, 413);
  assert.match(body(big).error, /larger than/);
  const chunked = await req('/api/jobs?model=ace-turbo', { method: 'POST', data: MP3, ip: '192.0.2.8', headers: { 'Transfer-Encoding': 'chunked' } });
  assert.equal(chunked.status, 411);
  const wrongType = await req('/api/jobs?model=ace-turbo', { method: 'POST', data: MP3, ip: '192.0.2.8', headers: { 'Content-Type': 'application/json' } });
  assert.equal(wrongType.status, 415);
  const notMp3 = await req('/api/jobs?model=ace-turbo', { method: 'POST', data: `<?xml version="1.0"?>${'x'.repeat(100)}`, ip: '192.0.2.8' });
  assert.equal(notMp3.status, 415);
  assert.equal(hosts(), before);
  assert.deepEqual(await site.d1("SELECT COUNT(*) AS n FROM ai_demo_jobs WHERE status != 'rejected'"), [{ n: 0 }]);
});

// ---- whole generations ----

test('ai demo: a whole Runware generation, from the MP3 to the backing track, against the mock', async () => {
  const ip = '192.0.2.10';
  mock.bodies = [];
  mock.auth = [];
  const started = await startJob('ace-xl-turbo', ip, '&bpm=120&key=F%20major&beats=4');
  assert.equal(started.status, 202, started.body);
  const { id } = body(started);
  assert.match(id, /^[0-9a-f-]{36}$/);

  // What went to Runware: the model's fixed parameters, the MP3 as a data URI, the checked settings, the key in the header.
  const task = mock.bodies[0];
  assert.equal(task.taskType, 'audioInference');
  assert.equal(task.model, 'runware:ace-step@v1.5-xl-turbo');
  assert.equal(task.strength, 0.8);
  assert.equal(task.steps, 10);
  assert.equal(task.deliveryMethod, 'async');
  assert.equal(task.inputs.audio, `data:audio/mpeg;base64,${Buffer.from(MP3).toString('base64')}`);
  assert.deepEqual(task.settings, { lyrics: '[instrumental]', bpm: 120, keyScale: 'F major', timeSignature: 4 });
  assert.equal(mock.auth[0], `Bearer ${KEYS.RUNWARE_API_KEY}`);

  const job = await finish(id, ip);
  assert.equal(job.status, 'done');
  assert.deepEqual(job.clips, [{ index: 0, available: true }]);
  assert.ok(!JSON.stringify(job).includes('runware.ai'), 'the service address stays on the server');
  // The id is matched however it is spelled.
  assert.equal((await req(`/api/jobs/${id.toUpperCase()}`, { ip })).status, 200);

  const take = await req(`/api/jobs/${id}/audio/0`, { ip });
  assert.equal(take.status, 200);
  assert.equal(take.headers['content-type'], 'audio/mpeg');
  assert.equal(take.headers['cache-control'], 'no-store');
  assert.equal(take.body, AUDIO);
  assert.equal((await req(`/api/jobs/${id}/audio/1`, { ip })).status, 404);

  const limits = body(await req('/api/limits', { ip }));
  assert.deepEqual(limits.visitor, { used: 1, limit: 2 });
  assert.equal(limits.running, false);
  const [row] = await site.d1(`SELECT status, model, provider FROM ai_demo_jobs WHERE id = '${id}'`);
  assert.deepEqual({ ...row }, { status: 'done', model: 'ace-xl-turbo', provider: 'runware' });
});

test('ai demo: Mureka and kie.ai generations; a clip on a host that is not allowed is never fetched', async () => {
  mock.bodies = [];
  mock.auth = [];
  const mu = await startJob('mureka-drums', '192.0.2.11');
  assert.equal(mu.status, 202, mu.body);
  assert.deepEqual(mock.bodies[0], { mureka: 'upload', purpose: 'audio', size: MP3.length, type: 'audio/mpeg' });
  assert.equal(mock.bodies[1].generate_type, 'Drums');
  assert.equal(mock.bodies[1].upload_audio_id, 'upload-1');
  assert.deepEqual(mock.auth, [`Bearer ${KEYS.MUREKA_API_KEY}`, `Bearer ${KEYS.MUREKA_API_KEY}`]);
  const muJob = await finish(body(mu).id, '192.0.2.11');
  assert.deepEqual(muJob.clips, [{ index: 0, seconds: 12, available: true }]);
  assert.equal((await req(`/api/jobs/${muJob.id}/audio/0`, { ip: '192.0.2.11' })).body, AUDIO);

  mock.bodies = [];
  const kie = await startJob('kie-suno-instr', '192.0.2.12');
  assert.equal(kie.status, 202, kie.body);
  assert.deepEqual(mock.bodies[0], { kie: 'upload', uploadPath: 'osmd-ai-demo', starts: 'data:audio/mpeg;base64,' });
  assert.equal(mock.bodies[1].kie, '/api/v1/generate/add-instrumental');
  assert.equal(mock.bodies[1].model, 'V5_5');
  assert.equal(mock.bodies[1].title, 'Practice backing track');
  assert.equal(mock.bodies[1].uploadUrl, 'https://tempfile.redpandaai.co/osmd-ai-demo/in.mp3');
  const kieJob = await finish(body(kie).id, '192.0.2.12');
  assert.deepEqual(kieJob.clips, [{ index: 0, seconds: 12.4, available: true }, { index: 1, seconds: 11.9, available: false }]);
  assert.equal((await req(`/api/jobs/${kieJob.id}/audio/0`, { ip: '192.0.2.12' })).body, AUDIO);
  const refused = await req(`/api/jobs/${kieJob.id}/audio/1`, { ip: '192.0.2.12' });
  assert.equal(refused.status, 502);
  assert.match(body(refused).error, /evil\.example, which this demo does not fetch from/);
  assert.equal(calls('evil.example'), 0);
});

test('ai demo: the result download: no redirect to other hosts, at most two redirects, audio only, 30 MB at most', async () => {
  const cases = [
    ['redirect-evil', /evil\.example, which this demo does not fetch from/],
    ['loop', /redirected too often/],
    ['html', /something other than audio/],
    ['huge', /larger than 30 MB/],
  ];
  for (const [kind, message] of cases) {
    await withMock({ runwareFile: kind }, async () => {
      const ip = `192.0.2.4${cases.findIndex((c) => c[0] === kind)}`;
      const job = await finish(body(await startJob('ace-turbo', ip)).id, ip);
      const take = await req(`/api/jobs/${job.id}/audio/0`, { ip });
      assert.equal(take.status, 502, kind);
      assert.match(body(take).error, message);
    });
  }
  // Without a length, the stream is cut after 30 MB: the download breaks off instead of finishing.
  await withMock({ runwareFile: 'huge-stream' }, async () => {
    const ip = '192.0.2.45';
    const job = await finish(body(await startJob('ace-turbo', ip)).id, ip);
    const res = await fetch(`${site.base}${BASE}/api/jobs/${job.id}/audio/0`, {
      headers: { Authorization: AUTH, 'CF-Connecting-IP': ip, 'Sec-Fetch-Site': 'same-origin' },
    });
    let received = 0;
    await assert.rejects(async () => {
      for await (const chunk of res.body) received += chunk.byteLength;
    });
    assert.ok(received <= 30 * 1024 * 1024, `received ${received} bytes`);
  });
  assert.equal(calls('evil.example'), 0);
});

// ---- limits ----

test('ai demo: the per-visitor limit answers 429 before any service is called', async () => {
  const ip = '192.0.2.14';
  for (let i = 0; i < 2; i++) {
    const res = await startJob('ace-turbo', ip);
    assert.equal(res.status, 202);
    await finish(body(res).id, ip);
  }
  const before = hosts();
  const third = await startJob('ace-turbo', ip);
  assert.equal(third.status, 429);
  assert.equal(body(third).limit, 'visitor');
  assert.match(body(third).error, /your 2 generations for today/);
  assert.ok(Number(third.headers['retry-after']) > 0);
  assert.equal(hosts(), before);
  assert.equal((await startJob('ace-turbo', '192.0.2.15')).status, 202, 'someone else still can');
});

test('ai demo: the counts roll over at midnight UTC', async () => {
  const ip = '192.0.2.50';
  const ids = [];
  for (let i = 0; i < 2; i++) {
    const { id } = body(await startJob('ace-turbo', ip));
    ids.push(id);
    await finish(id, ip);
  }
  assert.equal((await startJob('ace-turbo', ip)).status, 429);
  const limits = body(await req('/api/limits', { ip }));
  const midnight = new Date(`${today()}T00:00:00Z`).getTime() + 86_400_000;
  assert.equal(limits.resetsAt, new Date(midnight).toISOString());
  // The same jobs, moved to yesterday, no longer count today.
  await site.d1(`UPDATE ai_demo_jobs SET day = '2000-01-01' WHERE id IN ('${ids.join("','")}')`);
  assert.equal(await used(ip), 0);
  assert.equal((await startJob('ace-turbo', ip)).status, 202);
});

test('ai demo: one generation at a time per visitor', async () => {
  await withMock({ runwarePoll: 'pending' }, async () => {
    const ip = '192.0.2.16';
    assert.equal((await startJob('ace-turbo', ip)).status, 202);
    const before = hosts();
    const second = await startJob('ace-turbo', ip);
    assert.equal(second.status, 429);
    assert.equal(body(second).limit, 'running');
    assert.equal(hosts(), before);
  });
});

test('ai demo: three times the visitor limit in attempts, refused ones included', async () => {
  await withMock({ runware: 'reject' }, async () => {
    const ip = '192.0.2.17';
    for (let i = 0; i < 6; i++) {
      const res = await startJob('ace-turbo', ip);
      assert.equal(res.status, 502);
      assert.equal(body(res).counted, false);
    }
    assert.equal(await used(ip), 0);
    const before = hosts();
    const seventh = await startJob('ace-turbo', ip);
    assert.equal(seventh.status, 429);
    assert.equal(body(seventh).limit, 'attempts');
    assert.equal(hosts(), before);
  });
});

test('ai demo: the daily limit for the whole demo answers 429', async () => {
  // A Worker of its own starts with an empty D1: one generation reaches a limit of one.
  await withSecrets({ ...SECRETS, AI_DEMO_TOTAL_PER_DAY: '1' }, async () => {
    assert.equal((await startJob('ace-turbo', '192.0.2.18')).status, 202);
    const before = hosts();
    const res = await startJob('ace-turbo', '192.0.2.19');
    assert.equal(res.status, 429);
    assert.equal(body(res).limit, 'total');
    assert.match(body(res).error, /for the whole demo are used up/);
    assert.equal(hosts(), before);
  });
});

// ---- what counts, what is said ----

test('ai demo: only an explicit refusal is free; a 5xx, a lost connection and a timeout count', async () => {
  const cases = [
    ['reject', 502, false, /Runware turned the request down: Invalid API key \[redacted\]/],
    ['http500', 502, true, /Runware answered HTTP 500 without JSON/],
    // A connection lost after the request went out: the test helper hands a thrown mock to the
    // Worker as an HTTP 500, so this case shows the 5xx path again (the Worker's catch for a
    // dropped connection gives 502 "could not be reached", also counted).
    ['netfail', 502, true, /Runware (could not be reached|answered HTTP 500)/],
    ['hang', 504, true, /Runware did not answer within 2 seconds/],
  ];
  for (const [i, [mode, status, counted, message]] of cases.entries()) {
    await withMock({ runware: mode }, async () => {
      const ip = `192.0.2.6${i}`;
      const res = await startJob('ace-turbo', ip);
      assert.equal(res.status, status, mode);
      assert.equal(body(res).counted, counted, mode);
      assert.match(body(res).error, message);
      assert.equal(await used(ip), counted ? 1 : 0, mode);
      noKey(res.body);
    });
  }
});

test('ai demo: Mureka and kie.ai refusals are free', async () => {
  const cases = [
    ['mureka-drums', { mureka: 'refuse' }, /Mureka turned the upload down \(HTTP 400\)/],
    ['kie-suno', { kie: 'upload-refuse' }, /kie\.ai answered code 401: You do not have access permissions/],
    ['kie-suno-instr', { kie: 'generate-refuse' }, /kie\.ai answered code 422: tags is required/],
  ];
  for (const [i, [model, settings, message]] of cases.entries()) {
    await withMock(settings, async () => {
      const ip = `192.0.2.7${i}`;
      const res = await startJob(model, ip);
      assert.equal(res.status, 502, model);
      assert.equal(body(res).counted, false, model);
      assert.match(body(res).error, message);
      assert.equal(await used(ip), 0);
    });
  }
});

test('ai demo: secrets are removed before shortening: a key across the cut, the base64 login', async () => {
  await withMock({ runware: 'reject-long' }, async () => {
    const res = await startJob('ace-turbo', '192.0.2.80');
    assert.equal(res.status, 502);
    assert.match(body(res).error, /x{100}\[redacted\]/);
    noKey(res.body);
  });
  await withMock({ runware: 'reject-login' }, async () => {
    const res = await startJob('ace-turbo', '192.0.2.81');
    assert.match(body(res).error, /echo \[redacted\]/);
    noKey(res.body);
  });
  const rows = await site.d1('SELECT error, stage FROM ai_demo_jobs');
  noKey(JSON.stringify(rows));
});

test('ai demo: secrets are removed from poll failures, status words and notes', async () => {
  await withMock({ runwarePoll: 'key-error' }, async () => {
    const ip = '192.0.2.82';
    const job = await finish(body(await startJob('ace-turbo', ip)).id, ip);
    assert.equal(job.status, 'failed');
    assert.match(job.error, /\[redacted\]/);
    noKey(JSON.stringify(job));
  });
  await withMock({ runwarePoll: 'key-stage' }, async () => {
    const ip = '192.0.2.83';
    const { id } = body(await startJob('ace-turbo', ip));
    await sleep(4200);
    const job = body(await req(`/api/jobs/${id}`, { ip }));
    assert.equal(job.status, 'running');
    assert.equal(job.stage, '[redacted]');
    noKey(JSON.stringify(job));
  });
  await withMock({ kie: 'poll-key-note' }, async () => {
    const ip = '192.0.2.84';
    const { id } = body(await startJob('kie-suno', ip));
    await sleep(4200);
    const job = body(await req(`/api/jobs/${id}`, { ip }));
    assert.equal(job.status, 'running');
    assert.match(job.note, /kie\.ai answered code 500: internal error near \[redacted\].*Asking again shortly/);
    noKey(JSON.stringify(job));
  });
  noKey(JSON.stringify(await site.d1('SELECT error, stage FROM ai_demo_jobs')));
});

test('ai demo: a failed poll keeps the job running and says so', async () => {
  const ip = '192.0.2.22';
  const res = await startJob('ace-turbo', ip);
  await withMock({ runwarePoll: 'http500' }, async () => {
    await sleep(4200);
    const job = body(await req(`/api/jobs/${body(res).id}`, { ip }));
    assert.equal(job.status, 'running');
    assert.match(job.note, /Runware answered HTTP 500.*Asking again shortly/);
  });
  assert.equal((await finish(body(res).id, ip)).status, 'done');
});

test('ai demo: jobs end: a running one after 20 minutes, a start never confirmed after a few', async () => {
  const ip = '192.0.2.23';
  await withMock({ runwarePoll: 'pending' }, async () => {
    const { id } = body(await startJob('ace-turbo', ip));
    await site.d1(`UPDATE ai_demo_jobs SET created_at = created_at - 21 * 60000, polled_at = 0 WHERE id = '${id}'`);
    const job = body(await req(`/api/jobs/${id}`, { ip }));
    assert.equal(job.status, 'failed');
    assert.match(job.error, /had not finished after 20 minutes/);
  });
  // A job left in `submitting` (the Worker stopped after reserving): it ends, counts, and frees the slot.
  const id = '11111111-2222-4333-8444-555555555555';
  const [{ visitor }] = await site.d1(`SELECT visitor FROM ai_demo_jobs WHERE status = 'failed' AND error LIKE '%20 minutes%' LIMIT 1`);
  await site.d1(
    `INSERT INTO ai_demo_jobs (id, day, visitor, created_at, model, provider, status, polled_at)
     VALUES ('${id}', '${today()}', '${visitor}', ${Date.now() - 60_000}, 'ace-turbo', 'runware', 'submitting', 0)`,
  );
  const fresh = body(await req(`/api/jobs/${id}`, { ip }));
  assert.equal(fresh.status, 'running');
  assert.equal(fresh.stage, 'starting');
  assert.equal(body(await startJob('ace-turbo', ip)).limit, 'running', 'a fresh `submitting` job holds the slot');
  await site.d1(`UPDATE ai_demo_jobs SET created_at = ${Date.now() - 4 * 60_000} WHERE id = '${id}'`);
  const stale = body(await req(`/api/jobs/${id}`, { ip }));
  assert.equal(stale.status, 'failed');
  assert.match(stale.error, /never confirmed.*counts against today/);
  assert.equal(await used(ip), 2);
});

test('ai demo: a model whose service has no key is refused with 503', async () => {
  await withSecrets({ ...SECRETS, KIE_API_KEY: '' }, async () => {
    const before = hosts();
    const res = await startJob('kie-suno', '192.0.2.24');
    assert.equal(res.status, 503);
    assert.match(body(res).error, /kie\.ai is not set up/);
    assert.equal(hosts(), before);
  });
});

test('ai demo: nothing went anywhere but the mocks', () => {
  assert.deepEqual(site.calls.other, []);
  assert.equal(calls('evil.example'), 0);
});

// ---- switched off ----

const { AI_DEMO: _on, ...SWITCHED_OFF } = SECRETS; // every AI secret and limit, but not the switch

test('ai demo: switched off (wrangler.jsonc as it ships), every address is the site\'s 404, nothing touched', async () => {
  await withSecrets(SWITCHED_OFF, async () => {
    const notFound = await site.request('/no-such-page/');
    assert.equal(notFound.status, 404);
    const asked = [
      ['GET', `${BASE}/`],
      ['GET', `${BASE}`],
      ['GET', `${BASE}/demo.js`],
      ['GET', `${BASE}/lame.min.js`],
      ['GET', `${BASE}/api/limits`],
      ['GET', `${BASE}/some/deeper/path`],
      ['GET', '/demos/AI-Accompaniment/'],
      ['POST', `${BASE}/api/jobs?model=ace-turbo`],
      ['POST', `${BASE}/`],
    ];
    for (const [method, path] of asked) {
      for (const auth of [{}, { Authorization: AUTH }]) {
        const res = await site.request(path, {
          method,
          data: method === 'POST' ? MP3 : undefined,
          headers: { 'CF-Connecting-IP': '192.0.2.240', Origin: new URL(site.base).origin, 'Content-Type': 'audio/mpeg', ...auth },
        });
        const what = `${method} ${path}${auth.Authorization ? ' (logged in)' : ''}`;
        assert.equal(res.status, 404, what);
        assert.equal(res.body, notFound.body, `${what}: the ordinary 404 page`);
        assert.equal(res.headers['www-authenticate'], undefined, what);
        // The headers the site gives any missing address, none of the demo's own (no-store ...).
        for (const name of ['cache-control', 'x-robots-tag', 'strict-transport-security', 'content-type', 'x-frame-options']) {
          assert.equal(res.headers[name], notFound.headers[name], `${what}: ${name}`);
        }
        assert.doesNotMatch(res.body, /accompaniment|data-ai-demo/i, what);
      }
    }
    const head = await site.request(`${BASE}/`, { method: 'HEAD' });
    assert.equal(head.status, 404);
    // Plain http: no redirect to https either, which would show that something is there.
    const http = await site.request(`${BASE}/`, { headers: { Host: 'opensheetmusicdisplay.org' } });
    assert.equal(http.status, 404);
    assert.equal(http.headers.location, undefined);
    assert.equal(hosts(), 0, 'no call to an AI service');
    assert.equal(otherCalls(), 0, 'no call anywhere else');
    assert.deepEqual(await site.d1('SELECT COUNT(*) AS n FROM ai_demo_jobs'), [{ n: 0 }]);
    assert.deepEqual(await site.d1('SELECT COUNT(*) AS n FROM ai_demo_login_failures'), [{ n: 0 }]);
  });
});

for (const value of ['On', 'ON', 'true', '1', ' on', '']) {
  test(`ai demo: AI_DEMO=${JSON.stringify(value)} is not "on": the 404, nothing touched`, async () => {
    await withSecrets({ ...SWITCHED_OFF, AI_DEMO: value }, async () => {
      const page = await site.request(`${BASE}/`, { headers: { Authorization: AUTH } });
      assert.equal(page.status, 404);
      assert.equal(page.headers['www-authenticate'], undefined);
      const job = await startJob('ace-turbo', '192.0.2.241');
      assert.equal(job.status, 404);
      assert.equal(hosts() + otherCalls(), 0);
      assert.deepEqual(await site.d1('SELECT COUNT(*) AS n FROM ai_demo_jobs'), [{ n: 0 }]);
      assert.deepEqual(await site.d1('SELECT COUNT(*) AS n FROM ai_demo_login_failures'), [{ n: 0 }]);
    });
  });
}
