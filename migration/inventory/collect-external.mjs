// Finds every link to opensheetmusicdisplay.org from outside this site that we control or know of.
// Read-only against GitHub (gh must be signed in; private repositories are cloned shallow into a
// scratch folder), npm and the WordPress.org plugin API:
//   node migration/inventory/collect-external.mjs <scratchDir> <outFile.json>
// It scans every repository of the opensheetmusicdisplay organization (its visibility comes from
// gh), the library's wiki, npm's record of the package, the WordPress.org plugin page, and what
// private.config.json (git-ignored, see private.config.example.json) names: extra repositories and
// folders of internal notes. The output names where each link was found, so it stays out of the
// repository: build.mjs writes the redacted inventories into it and the full ones elsewhere.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [scratch, outFile] = process.argv.slice(2);
if (!outFile) throw new Error('usage: collect-external.mjs <scratchDir> <outFile.json>');
const configFile = new URL('./private.config.json', import.meta.url);
const config = existsSync(configFile) ? JSON.parse(readFileSync(configFile, 'utf8')) : { extraRepos: [], noteFolders: [] };
mkdirSync(scratch, { recursive: true });

const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...opts });
const UA = 'osmd-url-inventory';

// What to scan: all repositories of the org, plus the phonicscore ones that belong to OSMD.
const orgRepos = JSON.parse(sh('gh', ['repo', 'list', 'opensheetmusicdisplay', '--limit', '100', '--json', 'name,visibility,homepageUrl']));
const repos = orgRepos.map((r) => ({ org: 'opensheetmusicdisplay', name: r.name, visibility: r.visibility, homepage: r.homepageUrl }));
for (const full of config.extraRepos) {
  const [org, name] = full.split('/');
  repos.push({ org, name, visibility: JSON.parse(sh('gh', ['repo', 'view', full, '--json', 'visibility'])).visibility });
}
// This site's own repository is not "outside"; its worktrees hold the new site, not links to it.
const skipRepos = new Set(['opensheetmusicdisplay.org']);

const hits = [];
// Whole URLs with a scheme (or //), and bare "opensheetmusicdisplay.org/<path>"; an e-mail address
// (@opensheetmusicdisplay.org) is not a link.
const URL_RE = /(?<![@\w.-])((?:https?:)?\/\/)?((?:[a-z0-9-]+\.)*opensheetmusicdisplay\.org)(?![a-z0-9-])((?:[/?#][^\s"'<>)\]`\\,;|*]*)?)/gi;

function scanText(source, text) {
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(URL_RE)) {
      const [, scheme, host, rest] = m;
      // A bare domain with no scheme and no path is prose, not an address anyone clicks.
      if (!scheme && !rest) continue;
      hits.push({ source: source(i + 1), host: host.toLowerCase(), path: rest || '/', url: `https://${host.toLowerCase()}${rest || '/'}`.replace(/[.:]+$/, '') });
    }
  });
}

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage', 'worktrees']);
function walk(dir, visit) {
  for (const entry of readdirSync(dir)) {
    const p = path.join(dir, entry);
    const s = statSync(p);
    if (s.isDirectory()) {
      if (!SKIP_DIRS.has(entry)) walk(p, visit);
    } else if (s.size < 2_000_000 && !/\.(png|jpe?g|gif|svg|ico|woff2?|ttf|zip|gz|mp[34]|wav|pdf|map|lock|min\.js)$/i.test(entry) && !/package-lock/.test(entry)) {
      visit(p);
    }
  }
}

function scanRepo(label, dir) {
  walk(dir, (file) => {
    let text;
    try { text = readFileSync(file, 'utf8'); } catch { return; }
    if (text.includes('\u0000')) return;
    const rel = path.relative(dir, file);
    scanText((line) => `${label}:${rel}:${line}`, text);
  });
}

for (const r of repos) {
  if (skipRepos.has(r.name)) continue;
  const dir = path.join(scratch, `${r.org}__${r.name}`);
  if (!existsSync(dir)) sh('gh', ['repo', 'clone', `${r.org}/${r.name}`, dir, '--', '--depth', '1', '-q']);
  scanRepo(`repo:${r.org}/${r.name}`, dir);
  if (r.homepage) scanText(() => `github:${r.org}/${r.name}:homepage`, r.homepage);
}

// The wiki of the library, a separate git repository.
const wikiDir = path.join(scratch, 'opensheetmusicdisplay__wiki');
if (!existsSync(wikiDir)) sh('git', ['clone', '-q', '--depth', '1', 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.wiki.git', wikiDir]);
scanRepo('wiki:opensheetmusicdisplay/opensheetmusicdisplay.wiki', wikiDir);

// npm page: the registry's own record of the package (homepage, bugs, README).
const npm = await (await fetch('https://registry.npmjs.org/opensheetmusicdisplay', { headers: { 'User-Agent': UA } })).json();
scanText(() => `npm:opensheetmusicdisplay@${npm['dist-tags'].latest}`, JSON.stringify({ homepage: npm.homepage, bugs: npm.bugs }) + '\n' + (npm.readme || ''));

// WordPress.org plugin page of the free plugin.
const wpPlugin = await (await fetch('https://api.wordpress.org/plugins/info/1.0/opensheetmusicdisplay.json', { headers: { 'User-Agent': UA } })).json();
scanText(() => 'wordpress.org:opensheetmusicdisplay', JSON.stringify(wpPlugin).replace(/\\\//g, '/').replace(/\\n/g, '\n'));

// Internal notes (folders from the config). `note:<folder name>/<file>:<line>`.
for (const folder of config.noteFolders) {
  walk(folder, (file) => {
    if (!/\.(md|html|txt|json|py)$/.test(file) || file.includes(`${path.sep}website-relaunch${path.sep}`)) return;
    scanText((line) => `note:${path.relative(folder, file)}:${line}`, readFileSync(file, 'utf8'));
  });
}

writeFileSync(outFile, JSON.stringify({ scanned: repos.map((r) => ({ repo: `${r.org}/${r.name}`, visibility: r.visibility })), hits }, null, 1));
console.log(`${hits.length} hits in ${repos.length} repositories`);
