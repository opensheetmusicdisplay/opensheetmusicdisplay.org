// Measures how long public OSMD from npm takes to read (load()) and render (render()) the test scores in
// scores.json, in Google Chrome, for the speed table on /docs/faq/. Raw numbers go to results/.
//
//   cd benchmarks && npm ci
//   node run.mjs                                   5 fresh headless sessions of OSMD 3.0.0, 2 warm-up + 10 rounds each
//   node run.mjs --osmd 2.3.1                      the same for another version in package.json ("osmd-<version>")
//   node run.mjs --headed --sessions 3             with a visible window, to compare with headless
//   node run.mjs --summary results/<file>.json     the table of a saved run (--html: the rows for the FAQ)
//
// Options: --sessions N, --warmup N, --rounds N, --only <score id>, --chrome <path to the Chrome binary>
// (default: the installed Google Chrome, Playwright's "chrome" channel), --out <file>.
//
// Method: each session is a new Chrome process with a new profile and one page (bench.html). The page makes
// one OSMD instance for a 1000 px wide container with A4 portrait pages (pageFormat "A4_P", SVG backend,
// autoResize off) and fetches the score files first. Each round loads and renders every score once, the
// first score rotating from round to round; before each score the page waits for two frames and an idle
// callback, so the previous score's paint and idle work aren't timed. Read is `await osmd.load(text)`, render
// is `osmd.render()`, timed with performance.now(). Warm-up rounds are saved, flagged, and left out of the
// summary. The summary gives per score the median of all measured runs of all sessions, the range (min to
// max) and the interquartile range; "together" is the median of read + render per run.
//
// The scores are downloaded from the public OSMD repository at the tag in scores.json into a cache outside
// the repository (the system's temp folder) and checked against their SHA-256. Close other heavy programs
// while measuring: the load average at the start of each session is saved with the results.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { cpus, loadavg, platform, release, tmpdir, totalmem } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, 'package.json'));
const config = JSON.parse(readFileSync(join(here, 'scores.json'), 'utf8'));

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : fallback;
};

// ---------------------------------------------------------------------------------------------
// Statistics and the summary table

function quantile(sorted, q) {
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

function stats(values) {
  const s = [...values].sort((a, b) => a - b);
  return { n: s.length, median: quantile(s, 0.5), q1: quantile(s, 0.25), q3: quantile(s, 0.75), min: s[0], max: s[s.length - 1] };
}

const ms = (x) => `${Math.round(x)}`;

function summarize(result) {
  const lines = [];
  const { environment: env } = result;
  lines.push(
    `OSMD ${env.osmd}, ${env.browser} (${env.mode}), ${env.machine}; ${env.sessions} sessions x ${env.rounds} rounds (+${env.warmup} warm-up), ${env.date}`
  );
  lines.push('');
  lines.push('| Score | Measures | Pages | Read median (IQR; min-max) | Render median (IQR; min-max) | Together median (IQR) |');
  lines.push('|---|---:|---:|---|---|---|');
  const summary = {};
  for (const score of config.scores) {
    const runs = result.rows.filter((r) => r.score === score.id && !r.warmup);
    if (!runs.length) continue;
    const read = stats(runs.map((r) => r.read));
    const render = stats(runs.map((r) => r.render));
    const together = stats(runs.map((r) => r.read + r.render));
    const perSession = [...new Set(runs.map((r) => r.session))].map((s) => {
      const own = runs.filter((r) => r.session === s);
      return stats(own.map((r) => r.read + r.render)).median;
    });
    summary[score.id] = { measures: runs[0].measures, pages: runs[0].pages, read, render, together, sessionMedians: perSession };
    lines.push(
      `| ${score.title} | ${runs[0].measures} | ${runs[0].pages} | ${ms(read.median)} (${ms(read.q1)}-${ms(read.q3)}; ${ms(read.min)}-${ms(read.max)}) | ${ms(render.median)} (${ms(render.q1)}-${ms(render.q3)}; ${ms(render.min)}-${ms(render.max)}) | ${ms(together.median)} (${ms(together.q1)}-${ms(together.q3)}) |`
    );
  }
  lines.push('');
  lines.push('Median of read + render per session: ' +
    Object.entries(summary).map(([id, s]) => `${id} ${s.sessionMedians.map(ms).join(', ')}`).join('; '));
  return { text: lines.join('\n'), summary };
}

/** The table rows of /docs/faq/: the median in milliseconds, and the fastest to the slowest run in brackets. */
function htmlRows(summary) {
  const cell = (s) => `<td align="right">${ms(s.median)} (${ms(s.min)} to ${ms(s.max)})</td>`;
  const blob = `https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/${config.tag}/test/data/`;
  return config.scores
    .filter((score) => summary[score.id])
    .map((score) => {
      const s = summary[score.id];
      return `<tr><td><a href="${blob}${score.file}">${score.title}</a></td><td align="right">${s.measures}</td><td align="right">${s.pages}</td>${cell(s.read)}${cell(s.render)}${cell(s.together)}</tr>`;
    })
    .join('\n');
}

if (flag('summary')) {
  const file = resolve(option('summary'));
  const { text, summary } = summarize(JSON.parse(readFileSync(file, 'utf8')));
  console.log(flag('html') ? htmlRows(summary) : text);
  process.exit(0);
}

// ---------------------------------------------------------------------------------------------
// The scores, downloaded once and checked

const cache = join(tmpdir(), 'osmd-bench-scores', config.tag);
mkdirSync(cache, { recursive: true });
for (const score of config.scores) {
  const file = join(cache, score.file);
  if (!existsSync(file)) {
    const response = await fetch(config.base + score.file);
    if (!response.ok) throw new Error(`${score.file}: HTTP ${response.status}`);
    writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  }
  const sha = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (sha !== score.sha256) throw new Error(`${score.file}: SHA-256 ${sha}, expected ${score.sha256}`);
}

// ---------------------------------------------------------------------------------------------
// A static server for the page, the OSMD builds and the scores

const version = option('osmd', '3.0.0');
const osmdDir = dirname(require.resolve(`osmd-${version}/package.json`));
const osmdVersion = JSON.parse(readFileSync(join(osmdDir, 'package.json'), 'utf8')).version;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.xml': 'application/xml' };
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  let file;
  if (path === '/' || path === '/bench.html') file = join(here, 'bench.html');
  else if (path === `/osmd/${version}/build/opensheetmusicdisplay.min.js`) file = join(osmdDir, 'build', 'opensheetmusicdisplay.min.js');
  else if (path.startsWith('/scores/') && config.scores.some((s) => `/scores/${s.file}` === path)) file = join(cache, path.slice(8));
  if (!file) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[file.slice(file.lastIndexOf('.'))] ?? 'application/octet-stream' });
  createReadStream(file).pipe(response);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

// ---------------------------------------------------------------------------------------------
// The sessions

const { chromium } = require('playwright-core');
const headed = flag('headed');
const sessions = Number(option('sessions', 5));
const warmup = Number(option('warmup', 2));
const rounds = Number(option('rounds', 10));
const only = option('only');
const scores = config.scores.filter((s) => !only || s.id === only);
const chromePath = option('chrome');

function sh(command, commandArgs) {
  try {
    return execFileSync(command, commandArgs, { encoding: 'utf8' }).trim();
  } catch {
    return undefined;
  }
}
const machine =
  platform() === 'darwin'
    ? `${sh('sysctl', ['-n', 'hw.model'])}, ${sh('sysctl', ['-n', 'machdep.cpu.brand_string'])}, ${cpus().length} cores, ${Math.round(totalmem() / 2 ** 30)} GB, macOS ${sh('sw_vers', ['-productVersion'])}`
    : `${cpus()[0]?.model}, ${cpus().length} cores, ${Math.round(totalmem() / 2 ** 30)} GB, ${platform()} ${release()}`;
const power = platform() === 'darwin' ? sh('pmset', ['-g', 'batt'])?.split('\n')[0].replace(/^Now drawing from /, '').replace(/'/g, '') : undefined;

const rows = [];
const sessionInfo = [];
let browserVersion;
let userAgent;
for (let session = 0; session < sessions; session++) {
  const load = loadavg().map((x) => Math.round(x * 100) / 100);
  const browser = await chromium.launch({
    headless: !headed,
    ...(chromePath ? { executablePath: chromePath } : { channel: 'chrome' }),
  });
  browserVersion = browser.version();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${origin}/bench.html?osmd=${encodeURIComponent(version)}`);
  await page.waitForFunction(() => window.benchReady === true);
  const t = Date.now();
  const result = await page.evaluate((input) => window.runSession(input), { scores, warmup, rounds });
  await browser.close();
  userAgent = result.userAgent;
  for (const row of result.rows) rows.push({ session, ...row });
  sessionInfo.push({ session, loadAverage: load, seconds: Math.round((Date.now() - t) / 100) / 10 });
  console.log(`session ${session + 1}/${sessions}: ${result.rows.length} runs in ${((Date.now() - t) / 1000).toFixed(1)} s, load average ${load.join(' ')}`);
}
server.close();

const date = new Date().toISOString();
const environment = {
  date,
  osmd: osmdVersion,
  osmdSource: `npm opensheetmusicdisplay@${osmdVersion}, build/opensheetmusicdisplay.min.js`,
  browser: `Google Chrome ${browserVersion}`,
  userAgent,
  mode: headed ? 'headed' : 'headless',
  machine,
  power,
  node: process.versions.node,
  playwright: JSON.parse(readFileSync(require.resolve('playwright-core/package.json'), 'utf8')).version,
  sessions,
  warmup,
  rounds,
  layout: 'one OSMD instance per session, container 1000 px wide, pageFormat A4_P, backend svg, autoResize false',
  read: 'await osmd.load(fileText): the file text fetched before, so no network time',
  render: 'osmd.render(), synchronous',
  scoresFrom: config.base,
};
const result = { environment, sessions: sessionInfo, rows };
const out = option('out', join(here, 'results', `${date.slice(0, 10)}-osmd-${osmdVersion}-${environment.mode}${only ? `-${only}` : ''}.json`));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(result, null, 1) + '\n');
console.log(`\nSaved ${rows.length} runs to ${out}\n`);
console.log(summarize(result).text);
