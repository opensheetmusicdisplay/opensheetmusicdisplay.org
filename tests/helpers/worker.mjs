// The site's Worker for tests, as Cloudflare runs it: the real workerd and static-assets layer
// through wrangler's unstable_startWorker, wrangler.jsonc as it is, the build in dist/. Every
// fetch the Worker makes goes to a mock here, so `npm test` needs no network: Postmark's Email
// API and Turnstile's siteverify by default, any other host by the test file's own mocks.
//
//   import { startTestWorker, TURNSTILE } from './helpers/worker.mjs';
//   let site;
//   before(async () => (site = await startTestWorker({ secrets: { POSTMARK_SERVER_TOKEN: POSTMARK.TOKEN } })));
//   after(() => site.dispose());
//   test('…', async () => { const res = await site.request('/my-route/', { method: 'POST', data: 'a=1' }); });
//
// Requests go out through curl, called asynchronously: the dev proxy lives in this process, so a
// blocking call would hang it, and `--path-as-is` sends odd paths (//, \, %2F) as they are.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { unstable_startWorker } from 'wrangler';

const run = promisify(execFile);
export const root = fileURLToPath(new URL('../..', import.meta.url));
export const at = (p) => path.join(root, p);

/**
 * Cloudflare's published Turnstile test secrets (one always passes, one always fails) and the
 * dummy token the test site keys hand out. The siteverify mock below answers as Cloudflare does
 * for them. https://developers.cloudflare.com/turnstile/troubleshooting/testing/
 */
export const TURNSTILE = {
  PASS: '1x0000000000000000000000000000000AA',
  FAIL: '2x0000000000000000000000000000000AA',
  TOKEN: 'XXXX.DUMMY.TOKEN.XXXX',
};
/**
 * Postmark's Email API as the mock plays it. TOKEN is made up; the mock takes no other. A test
 * that wants Postmark to fail mocks api.postmarkapp.com itself (`outbound`).
 * https://postmarkapp.com/developer/api/email-api
 */
export const POSTMARK = {
  HOST: 'api.postmarkapp.com',
  TOKEN: 'pm-test-0000-not-a-token',
};

/** What one request to Postmark carried: address, method, every header (lowercased), JSON body. */
export async function postmarkCall(req) {
  return {
    url: req.url,
    method: req.method,
    headers: Object.fromEntries([...req.headers].map(([k, v]) => [k.toLowerCase(), v])),
    body: await req.json(),
  };
}

/** Made up: any <name>.<subdomain>.workers.dev address, as the _headers rule matches it. */
export const WORKERS_DEV = 'osmd-test.example-account.workers.dev';
export const BROWSER =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
export const GOOGLEBOT = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

/**
 * Newest modification time under `p` (a file or a folder), in ms. src/i18n/available.gen.ts is left
 * out: `npm test` writes it again from the files on disk before it runs (scripts/i18n.mjs generate),
 * so on a fresh checkout it is always newer than a build made elsewhere, with the same content.
 */
function newest(p) {
  if (!existsSync(p) || p.endsWith(`${path.sep}available.gen.ts`)) return 0;
  const s = statSync(p);
  if (!s.isDirectory()) return s.mtimeMs;
  return Math.max(0, ...readdirSync(p).map((entry) => newest(path.join(p, entry))));
}

/** Fails unless dist/ was built after the last change to what the build reads. */
export function assertFreshBuild() {
  const built = existsSync(at('dist/index.html')) ? statSync(at('dist/index.html')).mtimeMs : 0;
  if (!built) throw new Error('No build in dist/: run `npm run build` before `npm test`.');
  const sources = ['src', 'public', 'astro.config.mjs', 'package-lock.json'];
  const changed = sources.filter((p) => newest(at(p)) > built);
  if (changed.length) {
    throw new Error(`dist/ is older than ${changed.join(', ')}: run \`npm run build\` before \`npm test\`.`);
  }
}

/**
 * What the Worker logs (console.log, console.error ...) reaches this process's stdout and stderr.
 * While a test Worker runs, every chunk written there is also kept in its `site.logs`, so a test
 * can read what was logged (and prove what never was).
 */
const listeners = new Set();
for (const stream of [process.stdout, process.stderr]) {
  const write = stream.write.bind(stream);
  stream.write = (chunk, ...rest) => {
    if (listeners.size) {
      const text = typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8');
      for (const listener of listeners) listener(text);
    }
    return write(chunk, ...rest);
  };
}

const asBindings = (values) =>
  Object.fromEntries(Object.entries(values).map(([name, value]) => [name, { type: 'plain_text', value }]));

/**
 * Starts the Worker.
 * - `secrets`: name → test value (plain text bindings); never a real secret.
 * - `bindings`: further bindings in wrangler's format, on top of wrangler.jsonc's.
 * - `outbound`: host → async (request) => Response, for the hosts a route talks to.
 * - `d1`: a local D1 for DB in a fresh folder, with these schema files applied (the kit's
 *   worker/schema.sql when `true`); without it DB is an empty in-memory database.
 * - `scheduled`: true lets `site.scheduled()` run the Worker's Cron Trigger handler (wrangler's
 *   testScheduled: GET /__scheduled runs `scheduled` instead of reaching `fetch`).
 * - `logLevel`: wrangler's. At the default "warn" the Worker's console.error and console.warn
 *   lines reach `site.logs`, its console.log lines only at "log".
 */
export async function startTestWorker({ secrets = {}, bindings = {}, outbound = {}, d1 = false, scheduled = false, logLevel = 'warn' } = {}) {
  assertFreshBuild();
  const calls = { mail: [], turnstile: [], other: [], byHost: {} };
  const logs = [];
  const listen = (text) => logs.push(...text.split('\n').filter((line) => line.trim()));
  listeners.add(listen);
  let persist = false;
  const wrangler = async (...args) =>
    (
      await run(process.execPath, [at('node_modules/wrangler/bin/wrangler.js'), ...args], {
        cwd: root,
        env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' },
        maxBuffer: 16 * 1024 * 1024,
      })
    ).stdout;
  if (d1) {
    persist = mkdtempSync(path.join(tmpdir(), 'osmd-org-d1-'));
    const schemas = d1 === true ? ['node_modules/@phonicscore/astro-kit/worker/schema.sql'] : d1;
    for (const file of schemas) await wrangler('d1', 'execute', 'DB', '--local', '--persist-to', persist, '--file', at(file));
  }

  const worker = await unstable_startWorker({
    config: at('wrangler.jsonc'),
    bindings: { ...asBindings(secrets), ...bindings },
    dev: {
      remote: false,
      inspector: false,
      watch: false,
      logLevel,
      persist,
      testScheduled: scheduled,
      server: { hostname: '127.0.0.1', port: 0 },
      // With `routes` in wrangler.jsonc, wrangler's local mode would rewrite every request to
      // http://opensheetmusicdisplay.org/…, whatever its Host. Cloudflare doesn't: the Worker sees
      // the address the visitor asked for (workers.dev, a version preview, the domain over https),
      // and the tests send that address as the Host header.
      inferOriginFromRoutes: false,
      outboundService: async (req) => {
        const url = new URL(req.url);
        if (outbound[url.hostname]) {
          (calls.byHost[url.hostname] ??= []).push(req.url);
          return outbound[url.hostname](req);
        }
        if (url.hostname === POSTMARK.HOST) {
          const call = await postmarkCall(req);
          calls.mail.push(call);
          if (call.headers['x-postmark-server-token'] !== POSTMARK.TOKEN) {
            return Response.json({ ErrorCode: 10, Message: 'The Server Token you provided in the X-Postmark-Server-Token request header was invalid.' }, { status: 401 });
          }
          return Response.json({ To: call.body.To, SubmittedAt: new Date().toISOString(), MessageID: crypto.randomUUID(), ErrorCode: 0, Message: 'OK' });
        }
        if (url.hostname === 'challenges.cloudflare.com' && url.pathname === '/turnstile/v0/siteverify') {
          const form = await req.formData();
          const secret = String(form.get('secret'));
          const token = String(form.get('response'));
          calls.turnstile.push({ secret, token });
          const success = secret === TURNSTILE.PASS && token === TURNSTILE.TOKEN;
          return Response.json(success ? { success } : { success, 'error-codes': ['invalid-input-response'] });
        }
        calls.other.push(req.url);
        return new Response('not mocked in tests', { status: 599 });
      },
    },
  });
  await worker.ready;
  /**
   * The Worker's DB binding as Miniflare hands it to Node (wrangler's local runtime holds it), or
   * null when the test took DB away from the Worker (a DB secret or a DB binding of another type):
   * then nothing in the Worker holds the file and `wrangler d1 execute` reads the folder.
   */
  let db;
  const database = async () => {
    if ('DB' in secrets || (bindings.DB && bindings.DB.type !== 'd1')) return null;
    if (db) return db;
    // `worker.ready` is wrangler's proxy; the runtime behind it can still be starting on a busy machine.
    let mf;
    for (let tries = 0; tries < 300 && !(mf = worker.raw.runtimes.find((runtime) => runtime.mf)?.mf); tries += 1) await new Promise((done) => setTimeout(done, 100));
    if (!mf) throw new Error("site.d1(): no local Miniflare in wrangler's dev environment (did its API change?)");
    return (db = await mf.getD1Database('DB', worker.config.name));
  };

  const site = {
    base: String(await worker.url).replace(/\/$/, ''),
    calls,
    /** Every line written to stdout or stderr while this Worker runs (its logs among them). */
    logs,

    /** A request through curl: status, lowercased headers, body. */
    async request(pathname, { method = 'GET', headers = {}, data, ua = BROWSER } = {}) {
      const args = ['-s', '-S', '-i', '--path-as-is', '--max-time', '30', '-A', ua, '-X', method];
      for (const [k, v] of Object.entries(headers)) args.push('-H', `${k}: ${v}`);
      if (data !== undefined) args.push('--data-raw', data);
      if (method === 'HEAD') args.push('-I');
      args.push(site.base + pathname);
      const { stdout } = await run('curl', args, { maxBuffer: 16 * 1024 * 1024 });
      const split = stdout.indexOf('\r\n\r\n');
      const head = split < 0 ? stdout : stdout.slice(0, split);
      const [statusLine, ...lines] = head.split('\r\n');
      const result = { status: Number(statusLine.split(' ')[1]), headers: {}, body: split < 0 ? '' : stdout.slice(split + 4) };
      for (const line of lines) {
        const i = line.indexOf(':');
        result.headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
      }
      return result;
    },

    /**
     * Runs the Worker's `scheduled` handler once, as the Cron Trigger would (needs `scheduled`).
     * It answers before the handler's waitUntil work is done: wait for its log lines.
     */
    async scheduled(cron = '25 * * * *') {
      if (!scheduled) throw new Error('startTestWorker({ scheduled: true }) for site.scheduled()');
      return site.request(`/__scheduled?cron=${encodeURIComponent(cron)}`);
    },

    /**
     * Rows of one SQL statement against the local D1 (needs `d1`), through the running Worker's own
     * DB binding: the same workerd process and database object the Worker uses, so the two never
     * meet at the SQLite file. (`wrangler d1 execute` opened the file from a second workerd process,
     * which failed at once with SQLITE_BUSY when it met a lock, for instance the WAL checkpoint the
     * Worker's database object makes when it closes the file, 10 seconds after its last query.)
     */
    async d1(sql) {
      if (!persist) throw new Error('startTestWorker({ d1: true }) for a local D1');
      const binding = await database();
      if (!binding) {
        const out = await wrangler('d1', 'execute', 'DB', '--local', '--persist-to', persist, '--json', '--command', sql);
        return JSON.parse(out)[0].results;
      }
      const { results } = await binding.prepare(sql).all();
      return JSON.parse(JSON.stringify(results));
    },

    async dispose() {
      listeners.delete(listen);
      await worker.dispose();
      if (persist) rmSync(persist, { recursive: true, force: true });
    },
  };
  return site;
}
