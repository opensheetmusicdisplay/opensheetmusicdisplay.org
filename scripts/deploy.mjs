// Deploys the build in dist/ in steps that can be undone (the `deploy` job of
// .github/workflows/ci.yml; `npm run deploy` from a terminal):
//
// 1. Which version is live? It must have all the traffic.
// 2. Upload the new version. It gets no traffic yet.
// 3. Compare its bindings with the live version's: the same database, the variables that live only
//    on the Worker unchanged, every secret and binding still there (scripts/deploy-bindings.mjs).
//    This is the check that matters: the database's id and the two Tarvent ids are not in this
//    repository, so an upload inherits them, and a wrong one would take leads and sign-ups away.
// 4. Ask the new version for a few pages at its own preview address.
// 5. Give it all the traffic, ask the live site the same, and go back to the old version when it
//    does not answer as it should.
//
// It stops before step 5 on anything unexpected; the live site is then untouched.
// `--upload-only` ends after step 4. `versions deploy` does not apply `routes`, `workers_dev` or
// `triggers` from wrangler.jsonc: after a change there run `npx wrangler triggers deploy`.
//
// Prints names of bindings, never a value.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { bindingProblems, configVarNames, liveVersion, smokeProblems } from './deploy-bindings.mjs';

const SITE = 'https://opensheetmusicdisplay.org';
const uploadOnly = process.argv.includes('--upload-only');
const stop = (message) => {
  console.error(`\nSTOP: ${message}`);
  process.exit(1);
};

function wrangler(args, { env = {}, show = false } = {}) {
  const run = spawnSync('npx', ['wrangler', ...args], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, WRANGLER_HIDE_BANNER: 'true', WRANGLER_SEND_METRICS: 'false', ...env },
  });
  // The upload lists the bindings with their values: show its errors only.
  if (show || run.status !== 0) process.stderr.write(run.stderr ?? '');
  if (run.status !== 0) stop(`wrangler ${args.slice(0, 2).join(' ')} failed (exit ${run.status}). The step before it is the state of the site.`);
  return run.stdout;
}
const json = (args) => JSON.parse(wrangler([...args, '--json']));
const bindingsOf = (id) => json(['versions', 'view', id]).resources.bindings;

/** Asks `origin` for the pages of `smokeProblems`, for up to a minute: a new version needs a moment to reach every place. */
async function smoke(origin, home) {
  let problems = [];
  for (let attempt = 0; attempt < 7; attempt += 1) {
    if (attempt) await new Promise((done) => setTimeout(done, 10_000));
    problems = await smokeProblems(origin, home);
    if (!problems.length) return [];
  }
  return problems;
}

const git = (...args) => spawnSync('git', args, { encoding: 'utf8' }).stdout.trim();
const home = readFileSync('dist/index.html', 'utf8');
// A build without the three PUBLIC_ variables has no analytics and no forms, and looks fine otherwise.
if (!home.includes('/um/lib.js')) stop('dist/ has no analytics: build with PUBLIC_SITE_ENV and PUBLIC_USERMAVEN_KEY (README, Deploy).');
if (!/\b0x4[\w-]{15,}/.test(readFileSync('dist/custom-development/index.html', 'utf8'))) stop('dist/ has no forms, or Turnstile\'s test key: build with the real PUBLIC_TURNSTILE_SITE_KEY (README, Deploy).');

const live = liveVersion(json(['deployments', 'status']));
if (!live) stop('the traffic is split between versions. Finish or undo that rollout first.');
console.log(`live now: ${live}`);

const message = `${uploadOnly ? 'upload only, not live: ' : 'main '}${git('rev-parse', '--short', 'HEAD')}: ${git('log', '-1', '--format=%s')}`.slice(0, 100);
const dir = mkdtempSync(join(tmpdir(), 'deploy-'));
const output = join(dir, 'wrangler.ndjson');
const log = wrangler(['versions', 'upload', '--message', message], { env: { WRANGLER_OUTPUT_FILE_PATH: output } });
const upload = readFileSync(output, 'utf8').trim().split('\n').map((line) => JSON.parse(line)).find((entry) => entry.type === 'version-upload');
rmSync(dir, { recursive: true });
if (!upload?.version_id) stop('wrangler did not say which version it uploaded.');
console.log(`uploaded: ${upload.version_id} (${message})`);
if (/Provisioning|Creating new/i.test(log)) stop('wrangler created a new resource instead of inheriting the database. The new version is not live; delete that empty database.');

const problems = bindingProblems(bindingsOf(live), bindingsOf(upload.version_id), configVarNames(readFileSync('wrangler.jsonc', 'utf8')));
if (problems.length) stop(`the new version's bindings are not the live version's:\n- ${problems.join('\n- ')}\nThe new version is not live. If a change is meant, deploy it by hand (README, Deploy).`);
console.log('bindings: the same database, variables and secrets as live');

if (!upload.preview_url) stop('the new version has no preview address to check.');
const before = await smoke(upload.preview_url, home);
if (before.length) stop(`the new version does not answer as it should at its preview address:\n- ${before.join('\n- ')}\nIt is not live.`);
console.log('preview address: ok');
if (uploadOnly) {
  console.log('--upload-only: nothing went live');
  process.exit(0);
}

wrangler(['versions', 'deploy', `${upload.version_id}@100%`, '--yes', '--message', message]);
console.log(`deployed: ${upload.version_id}`);
const after = await smoke(SITE, home);
if (after.length) {
  console.error(`\nThe live site does not answer as it should:\n- ${after.join('\n- ')}\nGoing back to ${live}.`);
  wrangler(['versions', 'deploy', `${live}@100%`, '--yes', '--message', `Back from ${upload.version_id}: the checks after the deploy failed`]);
  stop(`went back to ${live}.`);
}
console.log(`live site: ok. The way back: npx wrangler versions deploy ${live}@100%`);
