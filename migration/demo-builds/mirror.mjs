// Mirrors the hosted OSMD demo builds from the live WordPress site, byte for byte, into
// public/wp-content/uploads/sites/2/<build>/, and writes migration/demo-builds/<build>.manifest.json
// (path, bytes, SHA-256, content type the live site sent).
//
//   node migration/demo-builds/mirror.mjs            fetch every file a build loads or can load
//   node migration/demo-builds/mirror.mjs --verify   check public/ against the manifests and the manifests
//                                                    against the live site (re-fetches every file)
//   node migration/demo-builds/mirror.mjs --verify-local   only the local files against the manifests
//
// Read-only against the live site: a plain client name as user agent, one request at a time with a pause.
// Which files a build can request: its index.html (src/href), demo.css and annotations-ui.css (url()),
// demo.min.js (the sample table, the annotation files per sample, the webpack chunks it loads on demand,
// the sibling files it names), plus a few probes (LICENSE texts of the bundles, the resources folder of the
// demo's source tree). A file the live site doesn't have is recorded under "absent".
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const LIVE = 'https://opensheetmusicdisplay.org';
const BASE = '/wp-content/uploads/sites/2';
const BUILDS = ['ts-gh-sponsors-demo', 'ts-jianpu-demo', 'osmd-braille-demo'];
const UA = 'osmd-parity-mirror/1.0';
const PAUSE_MS = 350;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const dirOf = (b) => path.join(root, 'public', BASE, b);

// Files probed on every build (a build that doesn't have one answers 404 and the manifest lists it as absent).
const PROBES = [
  'index.html', 'demo.min.js', 'demo.min.js.LICENSE.txt', 'opensheetmusicdisplay.min.js', 'demo.css', 'annotations-ui.css',
  'favicon.ico', 'osmd-annotations-menu.min.js', 'osmd-annotations-menu.min.js.LICENSE.txt',
  'resources/arrow-down-s-fill.svg', 'resources/arrow-left-s-line.svg', 'resources/arrow-right-s-fill.svg',
  'resources/arrow-right-s-line.svg', 'resources/list-settings-fill.png', 'resources/list-settings-fill.svg',
  'resources/settings-5-fill.svg', 'resources/settings-5-line.svg',
];

// a checkout of the demo's source tree (read-only): OSMD_EXTENDED=<path of a checkout>.
const EXT = process.env.OSMD_EXTENDED;
function sourceFile(p) {
  if (!EXT) return null;
  const rel = p.startsWith('samples/annotations/')
    ? 'test/data/annotations/' + p.slice(20)
    : p.startsWith('samples/')
      ? 'test/data/' + p.slice(8)
      : p.startsWith('fonts/')
        ? 'demo/' + p
        : null;
  return rel && existsSync(path.join(EXT, rel)) ? { file: path.join(EXT, rel), name: 'the demo source tree' } : null;
}

async function get(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'manual' });
      const buf = Buffer.from(await res.arrayBuffer());
      await sleep(PAUSE_MS);
      return { status: res.status, type: res.headers.get('content-type') || '', buf };
    } catch (e) {
      await sleep(1500);
      if (attempt === 2) throw e;
    }
  }
}

const relOf = (ref) => ref.split(/[?#]/)[0].replace(/^\.\//, '');
const isLocal = (ref) => ref && !/^([a-z]+:)?\/\//i.test(ref) && !ref.startsWith('data:') && !ref.startsWith('/');

function candidates(build, texts) {
  const out = new Map(); // path -> why
  const add = (p, why) => p && !out.has(p) && out.set(p, why);
  for (const p of PROBES) add(p, 'probe');
  const html = texts['index.html'] || '';
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) if (isLocal(m[1])) add(relOf(m[1]), 'index.html');
  for (const css of ['demo.css', 'annotations-ui.css']) {
    for (const m of (texts[css] || '').matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) if (isLocal(m[1])) add(relOf(m[1]), css);
  }
  const js = texts['demo.min.js'] || '';
  // The sample table: the object that holds "Mozart, W.A. - Das Veilchen".
  const k = js.indexOf('"Mozart, W.A. - Das Veilchen"');
  let table = {};
  for (let start = js.lastIndexOf('{', k); start >= 0; start = js.lastIndexOf('{', start - 1)) {
    try {
      table = JSON.parse(js.slice(start, js.indexOf('}', k) + 1));
      break;
    } catch {}
  }
  // The build loads its samples from this folder (sampleFolder in the demo source): `samples/` on the live site.
  const folder = /="samples\/"/.test(js) ? 'samples/' : '';
  for (const f of Object.values(table)) add(folder + f, 'sample table');
  for (const m of js.matchAll(/"(annotations\/[^"]+)"/g)) add(folder + m[1], 'annotation of a sample');
  const ids = new Set([...js.matchAll(/\b\w\.e\((\d+)\)/g)].map((m) => m[1]));
  for (const id of ids) add(id === '13' ? 'osmd-annotations-menu.min.js' : `${id}.min.js`, 'webpack chunk ' + id);
  for (const id of ids) add(`${id === '13' ? 'osmd-annotations-menu' : id}.min.js.LICENSE.txt`, 'probe');
  return { files: out, samples: Object.keys(table).length, sampleFolder: folder };
}

async function mirror() {
  const base = process.env.MIRROR_BASE || LIVE;
  for (const build of BUILDS) {
    const dir = dirOf(build);
    mkdirSync(dir, { recursive: true });
    const url = (p) => `${base}${BASE}/${build}/${p}`;
    const texts = {};
    // the build's own entry files first: what they name decides the rest
    for (const p of ['', 'demo.min.js', 'demo.css', 'annotations-ui.css']) {
      const r = await get(url(p));
      texts[p === '' ? 'index.html' : p] = r.status === 200 ? r.buf.toString('utf8') : '';
    }
    const { files, samples, sampleFolder } = candidates(build, texts);
    const manifest = { build, source: `${LIVE}${BASE}/${build}/`, userAgent: UA, samples, sampleFolder, files: [], absent: [], fromSource: [] };
    for (const [p, why] of [...files].sort()) {
      const r = await get(url(p));
      const isMarkup = /text\/html/.test(r.type) && !p.endsWith('.html');
      if (r.status !== 200 || isMarkup) {
        // The live host answers 500 for samples/annotations/* and fonts/* and 404 for a few samples its own picker
        // lists (checked 2026-11-21): the demo can't load them there. They exist in the demo's source tree,
        // which is what the demo is built from.
        const from = sourceFile(p);
        if (from && (r.status === 500 || (r.status === 404 && p.startsWith('samples/')))) {
          const buf = readFileSync(from.file);
          const dest = path.join(dir, p);
          mkdirSync(path.dirname(dest), { recursive: true });
          writeFileSync(dest, buf);
          manifest.fromSource.push({ path: p, bytes: buf.length, sha256: sha(buf), source: from.name, liveStatus: r.status, why });
        } else manifest.absent.push({ path: p, why, status: r.status });
        continue;
      }
      const dest = path.join(dir, p);
      mkdirSync(path.dirname(dest), { recursive: true });
      writeFileSync(dest, r.buf);
      manifest.files.push({ path: p, bytes: r.buf.length, sha256: sha(r.buf), contentType: r.type, why });
    }
    // the folder address and /index.html answer the same bytes today
    const folder = await get(url(''));
    const explicit = await get(url('index.html'));
    manifest.folderAndIndexIdentical = folder.status === 200 && explicit.status === 200 && sha(folder.buf) === sha(explicit.buf);
        writeFileSync(path.join(here, `${build}.manifest.json`), JSON.stringify(manifest, null, 2) + '\n');
    const total = manifest.files.reduce((n, f) => n + f.bytes, 0);
    console.log(`${build}: ${manifest.files.length} from live + ${manifest.fromSource.length} from source, ${total} bytes, ${manifest.absent.length} absent, ${samples} samples`);
  }
}

function walk(dir, prefix = '') {
  return readdirSync(dir).flatMap((n) =>
    statSync(path.join(dir, n)).isDirectory() ? walk(path.join(dir, n), prefix + n + '/') : [prefix + n],
  );
}

async function verify(live) {
  let bad = 0;
  for (const build of BUILDS) {
    const manifest = JSON.parse(readFileSync(path.join(here, `${build}.manifest.json`), 'utf8'));
    const dir = dirOf(build);
    const known = new Set([...manifest.files, ...manifest.fromSource].map((f) => f.path));
    for (const p of walk(dir)) if (!known.has(p)) (bad++, console.log(`EXTRA   ${build}/${p} is not in the manifest`));
    for (const f of manifest.fromSource) {
      const file = path.join(dir, f.path);
      if (!existsSync(file) || sha(readFileSync(file)) !== f.sha256) (bad++, console.log(`LOCAL   ${build}/${f.path} differs from the manifest`));
    }
    for (const f of manifest.files) {
      const file = path.join(dir, f.path);
      if (!existsSync(file) || sha(readFileSync(file)) !== f.sha256) (bad++, console.log(`LOCAL   ${build}/${f.path} differs from the manifest`));
      if (live) {
        const r = await get(`${LIVE}${BASE}/${build}/${f.path}`);
        if (r.status !== 200 || sha(r.buf) !== f.sha256) (bad++, console.log(`LIVE    ${build}/${f.path} differs on the live site (${r.status})`));
      }
    }
    console.log(`${build}: ${manifest.files.length + manifest.fromSource.length} files checked${live ? ' against disk and the live site' : ' against disk'}`);
  }
  process.exit(bad ? 1 : 0);
}

const arg = process.argv[2];
if (arg === '--verify') await verify(true);
else if (arg === '--verify-local') await verify(false);
else await mirror();
