// Every internal link of every built page goes somewhere. A link is internal when its href starts
// with "/" (not "//") or with this site's own address (https://opensheetmusicdisplay.org/, with
// or without www, http or https). Its target passes when the build has it (a file, or a folder's
// index.html for an address ending in "/"), or when the Worker answers it: 200 from a route, or a
// redirect (public/_redirects or a Worker route) that lands on a page that answers 200 or on
// another host. Everything else fails, with the pages that link it. The Worker runs in workerd as
// Cloudflare runs it (tests/helpers/worker.mjs), so the redirect answers are the real ones.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { startTestWorker, at } from './helpers/worker.mjs';

const dist = at('dist');
const SITE = /^https?:\/\/(www\.)?opensheetmusicdisplay\.org(?=[/?#]|$)/i;

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

/** Every .html file under dir. */
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(p);
    return entry.name.endsWith('.html') ? [p] : [];
  });
}

const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === '#'
      ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)))
      : (entities[e.toLowerCase()] ?? m)
  );

/** The site-relative target of an internal href ("/path?query", no fragment), else null. */
export function internalTarget(href) {
  let h = decode(href).trim();
  if (SITE.test(h)) h = h.replace(SITE, '') || '/';
  if (h.startsWith('?') || h.startsWith('#')) return null; // same page
  if (!h.startsWith('/') || h.startsWith('//')) return null;
  h = h.split('#')[0];
  return h.startsWith('/') ? h : null;
}

/** True when the build serves this address as it is. */
function inBuild(target) {
  if (target.includes('?')) return false; // a query is the Worker's (old ?p= links and the like)
  let p;
  try {
    p = decodeURIComponent(target);
  } catch {
    return false;
  }
  const file = path.join(dist, p);
  if (!file.startsWith(dist)) return false;
  if (p.endsWith('/')) return existsSync(path.join(file, 'index.html'));
  return existsSync(file) && statSync(file).isFile();
}

/** null when the Worker answers the address with a page or a working redirect, else why not. */
async function workerProblem(target, hops = 0) {
  const res = await site.request(target);
  if (res.status === 200) return null;
  if ([301, 302, 307, 308].includes(res.status) && res.headers.location) {
    const next = new URL(res.headers.location, 'https://opensheetmusicdisplay.org');
    if (next.hostname !== 'opensheetmusicdisplay.org') return null; // another host: not this test's to check
    const nextTarget = next.pathname + next.search;
    if (inBuild(nextTarget)) return null;
    if (hops >= 2) return `redirects on and on (${res.status} to ${res.headers.location})`;
    const problem = await workerProblem(nextTarget, hops + 1);
    return problem && `${res.status} to ${res.headers.location}, which ${problem}`;
  }
  return `answers ${res.status}`;
}

test('every internal link of every built page has a target', { timeout: 600_000 }, async (t) => {
  const pages = htmlFiles(dist);
  assert.ok(pages.length >= 100, `only ${pages.length} pages in dist/`);
  const linkedFrom = new Map();
  let links = 0;
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const page = '/' + path.relative(dist, file).replace(/index\.html$/, '');
    for (const m of html.matchAll(/\shref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      const target = internalTarget(m[1] ?? m[2]);
      if (!target) continue;
      links++;
      if (!linkedFrom.has(target)) linkedFrom.set(target, new Set());
      linkedFrom.get(target).add(page);
    }
  }
  assert.ok(links > 1000, `only ${links} internal links found: is the build complete?`);

  const toAsk = [...linkedFrom.keys()].filter((t) => !inBuild(t));
  const failures = [];
  const queue = [...toAsk];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (queue.length) {
        const target = queue.shift();
        const problem = await workerProblem(target);
        if (problem) {
          const from = [...linkedFrom.get(target)].sort();
          failures.push(`${target} ${problem}; linked from ${from.slice(0, 5).join(', ')}${from.length > 5 ? ` and ${from.length - 5} more` : ''}`);
        }
      }
    })
  );
  t.diagnostic(`${pages.length} pages, ${links} internal links to ${linkedFrom.size} addresses, ${toAsk.length} of them answered by the Worker`);
  assert.deepEqual(failures.sort(), [], `dead internal links:\n${failures.join('\n')}`);
});

test('the link check sees what it should', () => {
  assert.equal(internalTarget('/docs/'), '/docs/');
  assert.equal(internalTarget('/docs/faq/#why'), '/docs/faq/');
  assert.equal(internalTarget('https://opensheetmusicdisplay.org/blog/'), '/blog/');
  assert.equal(internalTarget('http://www.opensheetmusicdisplay.org'), '/');
  assert.equal(internalTarget('https://opensheetmusicdisplay.org/?p=4321&amp;x=1'), '/?p=4321&x=1');
  assert.equal(internalTarget('https://opensheetmusicdisplay.org.example.com/'), null);
  assert.equal(internalTarget('//cdn.example.com/x.js'), null);
  assert.equal(internalTarget('https://github.com/opensheetmusicdisplay'), null);
  assert.equal(internalTarget('#main'), null);
  assert.equal(internalTarget('./favicon.ico'), null);
});
