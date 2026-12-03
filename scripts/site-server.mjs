// The built site for the whole-site checks (check-site.mjs, check-webkit.mjs): served by the real
// Worker in workerd (wrangler's unstable_startWorker, wrangler.jsonc as it is, dist/ as the
// assets), so pages get the headers, redirects and language Worker they get at Cloudflare. Or a
// deployed address, when one is given:
//   node scripts/check-site.mjs axe                      the local build
//   node scripts/check-site.mjs axe https://<address>    a deployed site
import { randomBytes } from 'node:crypto';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { switches } from '../src/switches.mjs';

export const root = fileURLToPath(new URL('..', import.meta.url));

/**
 * Starts the Worker on the build, or uses `base`. Returns the base URL, a close function and, with
 * `login: true`, the credentials of the pages behind the login (`login: { username, password }`).
 *
 * With `login`, the Worker starts the way the AI accompaniment demo needs it (the same helper the
 * tests use, tests/helpers/worker.mjs): AI_DEMO_USER and AI_DEMO_PASSWORD as test values made up for
 * this run (never a real secret), a local D1 with the kit's schema and worker/ai-schema.sql, and no
 * provider key, so nothing a visitor does can reach an AI service. Every request the Worker itself
 * makes is refused. For a deployed `base` there is no login: those pages stay out.
 */
export async function startSite(base, { login = false } = {}) {
  if (base) return { base: base.replace(/\/$/, ''), login: null, close: async () => {} };
  if (!existsSync(path.join(root, 'dist/index.html'))) throw new Error('No build in dist/: run `npm run build` first.');
  if (login) {
    const { startTestWorker } = await import('../tests/helpers/worker.mjs');
    const credentials = { username: 'check', password: randomBytes(18).toString('hex') };
    const worker = await startTestWorker({
      secrets: { AI_DEMO: 'on', AI_DEMO_USER: credentials.username, AI_DEMO_PASSWORD: credentials.password },
      d1: ['node_modules/@phonicscore/astro-kit/worker/schema.sql', 'worker/ai-schema.sql'],
    });
    return { base: worker.base, login: credentials, close: () => worker.dispose() };
  }
  const { unstable_startWorker } = await import('wrangler');
  const worker = await unstable_startWorker({
    config: path.join(root, 'wrangler.jsonc'),
    dev: {
      remote: false,
      inspector: false,
      watch: false,
      persist: false,
      logLevel: 'warn',
      server: { hostname: '127.0.0.1', port: 0 },
      // The Worker sees the local address it is asked at, not http://opensheetmusicdisplay.org/…,
      // which wrangler's local mode would infer from `routes` in wrangler.jsonc (as in
      // tests/helpers/worker.mjs).
      inferOriginFromRoutes: false,
      // The pages make no request the checks need to leave this machine for.
      outboundService: () => new Response('offline', { status: 503 }),
    },
  });
  await worker.ready;
  return { base: String(await worker.url).replace(/\/$/, ''), login: null, close: () => worker.dispose() };
}

/**
 * Pages behind a login: without it they answer 401 (503 while the login's secrets are unset), so
 * builtPages() leaves them out, and with it the language test does too. The whole-site checks audit
 * them when the site is started with a login (`startSite(undefined, { login: true })`,
 * `builtPages({ withLogin: true })`); the route's own behavior is tested in
 * tests/ai-accompaniment.test.mjs.
 */
export const LOGIN_PAGES = ['/demos/ai-accompaniment/'];

/**
 * The pages of LOGIN_PAGES the build has to hold: all of them while the AI demo's build switch is
 * on (aiDemo in src/switches.mjs), none while it is off (the page is not built then).
 */
export const expectedLoginPages = () => (switches.aiDemo ? LOGIN_PAGES : []);

/**
 * Every public page of the build, as the address it is served at: each index.html outside
 * LOGIN_PAGES (inside them too with `withLogin`), plus a missing address for the 404 page. With
 * `withLogin` it throws when a page of `expected` is not in the build; it always throws when a
 * page of LOGIN_PAGES that is switched off is in the build (an old build).
 */
export function builtPages({ withLogin = false, dist = path.join(root, 'dist'), expected = expectedLoginPages() } = {}) {
  const pages = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      // The hosted demo builds (public/wp-content/, migration/demo-builds/) are served as WordPress has
      // always served them: not pages of this site, so axe and layout don't audit them. `npm run
      // check:demos` is what tests them.
      if (entry.isDirectory()) {
        if (dir === dist && entry.name === 'wp-content') continue;
        walk(path.join(dir, entry.name));
      } else if (entry.name === 'index.html') {
        const rel = path.relative(dist, dir).split(path.sep).join('/');
        pages.push(rel ? `/${rel}/` : '/');
      }
    }
  };
  walk(dist);
  // A page named as behind the login that is not in the build would drop out of the audit unseen.
  if (withLogin) {
    const missing = expected.filter((l) => !pages.includes(l));
    if (missing.length) throw new Error(`LOGIN_PAGES lists ${missing.join(', ')}, which is not in the build: the audit of the pages behind the login would be empty`);
  }
  const switchedOff = LOGIN_PAGES.filter((l) => !expected.includes(l) && pages.includes(l));
  if (switchedOff.length) throw new Error(`${switchedOff.join(', ')} is switched off (src/switches.mjs) but in the build: build again`);
  const open = pages.filter((p) => withLogin || !LOGIN_PAGES.some((l) => p.startsWith(l))).sort();
  if (existsSync(path.join(dist, '404.html'))) open.push('/no-such-page/');
  return open;
}
