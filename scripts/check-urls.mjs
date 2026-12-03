// Every address anyone still uses answers 200, or one 301 whose target answers 200, in the local
// Worker (the build in dist/, wrangler.jsonc as it is, no network):
//
//   npm run build && npm run check:urls            [-- --online] [-- --list]
//
// It reads the four inventories in migration/inventory/ (urls, uploads, external-links,
// technical) and sends each address through the Worker, as a visitor without cookies or headers.
// What an address must answer comes from its `decision`:
//   keep, file    200 as it is                          media   200, or one 301 to a target that answers 200
//   redirect      one 301 to exactly `decision.to`, which answers 200 (a target on this site
//                 with a #fragment must have that id on its page)
//   gone          410, or the status the decision names (404: the site simply does not have it)
//   none          not in use (never existed): skipped
// The decisions are worked out again from migration/inventory/decisions.mjs (expectations.mjs); the
// inventories must say the same, or the run fails ("inventory out of date").
// A failure prints the address, what it got and what it should have got. Only one thing is excused
// as "waits for <who>" (migration/inventory/waits-for.json): the address answered exactly the
// expected 301 (or is itself the page someone else builds) and what is missing is that page or its
// #fragment. A wrong target, a wrong fragment, a chain or any other status always fails
// (scripts/url-check.mjs, tests/check-urls.test.mjs). A waits entry that no failure matches any
// more is printed as stale. Exit 1 on any failure, or when no address was checked.
//   --online   also fetch the targets on other hosts (osmd-wp.com, musicxml.tools, GitHub Pages)
//   --list     print every address with its result, not only the problems
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { startTestWorker, root } from '../tests/helpers/worker.mjs';
import { checkAddress, findWait } from './url-check.mjs';
import { decideUpload, decideUrl, decideExternal, decideTechnical } from '../migration/inventory/expectations.mjs';

const online = process.argv.includes('--online');
const list = process.argv.includes('--list');
const inv = (name) => JSON.parse(readFileSync(path.join(root, 'migration/inventory', name), 'utf8'));
const waits = inv('waits-for.json').waits.filter((w) => !w.unless || !existsSync(path.join(root, w.unless)));
const urls = inv('urls.json');
const uploads = inv('uploads.json');
const external = inv('external-links.json');
const technical = inv('technical.json');

// What each address must do is worked out again here from decisions.mjs (expectations.mjs); the
// `decision` stored in the inventories must be the same, or the inventories are stale.
const kindOf = (p) => urls.entries.find((e) => e.path === p)?.kind ?? 'other';
const stale = [];
const addresses = new Map();
function add(address, stored, fresh, file, entry) {
  if (fresh.action !== stored?.action || fresh.to !== stored?.to || fresh.status !== stored?.status) stale.push(`${address} [${file}]: inventory says ${JSON.stringify({ action: stored?.action, to: stored?.to, status: stored?.status })}, decisions.mjs says ${JSON.stringify({ action: fresh.action, to: fresh.to, status: fresh.status })}`);
  const e = addresses.get(address) ?? { address, decision: fresh, files: [], entry };
  if (!e.files.includes(file)) e.files.push(file);
  addresses.set(address, e);
}
for (const e of urls.entries) add(e.path, e.decision, decideUrl(e), 'urls', e);
for (const e of uploads.entries) add(e.path, e.decision, decideUpload(e.path), 'uploads', e);
for (const e of external.entries) add(e.path, e.decision, decideExternal(e.path, kindOf), 'external-links', e);
for (const e of technical.entries) add(e.address, e.decision, decideTechnical(e, urls.entries), 'technical', e);

const site = await startTestWorker();
const html = new Map();
const request = (p) => site.request(encodeURI(p).replace(/%25/g, '%'));
const pageHas = async (p, id) => {
  if (!html.has(p)) html.set(p, (await request(p)).body);
  return new RegExp(`\\bid=["']?${id.replace(/[^\w-]/g, '\\$&')}["'\\s>]`).test(html.get(p));
};
const offsiteStatus = new Map();
const offsite = online
  ? async (url) => {
      if (!offsiteStatus.has(url)) offsiteStatus.set(url, (await fetch(url, { headers: { 'User-Agent': 'osmd-redirect-check' } }).catch(() => ({ status: 0 }))).status);
      return offsiteStatus.get(url);
    }
  : null;

const results = [];
const queue = [...addresses.values()];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      results.push({ ...item, ...(await checkAddress(item, { request, pageHas, offsite })) });
    }
  }),
);
await site.dispose();
results.sort((a, b) => a.address.localeCompare(b.address));

const failures = [];
const waiting = [];
const dead = [];
const usedWaits = new Set();
let passed = 0;
let skipped = 0;
for (const r of results) {
  if (r.ok) {
    if (r.skipped) skipped++;
    else passed++;
    if (list) console.log(`ok    ${r.address}  ${r.got}`);
    continue;
  }
  if (r.missing) {
    // An upload that is dead on the live site today and has no rule: nothing was lost.
    if (r.decision.action === 'media' && r.entry.liveToday && ![200, 301, 302].includes(r.entry.liveToday.status)) {
      dead.push(r);
      continue;
    }
    const w = findWait(waits, r.missing, r.entry);
    if (w) {
      usedWaits.add(w);
      waiting.push({ ...r, who: w.who });
      continue;
    }
  }
  failures.push(r);
}
for (const line of stale) failures.push({ address: '(inventory out of date: run the build, see migration/inventory/README.md)', got: line, want: 'the inventory decision equal to decisions.mjs', files: [] });

const count = (name, entries) => `${name} ${entries.length}`;
console.log(`Addresses: ${[count('urls', urls.entries), count('uploads', uploads.entries), count('external links', external.entries), count('technical', technical.entries)].join(', ')} (${results.length} distinct)`);
console.log(`ok ${passed}, skipped as not in use ${skipped}, waiting ${waiting.length}, dead on the live site today and not redirected ${dead.length}, FAILED ${failures.length}`);
if (failures.length) {
  console.log('\nFAILED');
  for (const r of failures) console.log(`  ${r.address}\n      got  ${r.got}\n      want ${r.want}${r.missing ? '   (and nobody is listed as building it)' : ''}   [${(r.files ?? []).join(', ')}]`);
}
if (waiting.length) {
  console.log('\nWAITS FOR (migration/inventory/waits-for.json)');
  const by = new Map();
  for (const r of waiting) by.set(r.who, [...(by.get(r.who) ?? []), r.address]);
  for (const [who, list_] of by) console.log(`  waits for ${who}: ${list_.length}${list_.length <= 12 ? `\n      ${list_.join('\n      ')}` : ` (e.g. ${list_.slice(0, 3).join(', ')})`}`);
}
if (dead.length) {
  console.log('\nDEAD ON THE LIVE SITE TODAY (404 or 500 before the move, no redirect rule: nothing to keep)');
  for (const r of dead.slice(0, 10)) console.log(`  ${r.address}  (live: ${r.entry.liveToday.status})`);
  if (dead.length > 10) console.log(`  ... and ${dead.length - 10} more`);
}
const unused = waits.filter((w) => !usedWaits.has(w));
if (unused.length) console.log(`\nSTALE waits-for entries (nothing waits any more, delete them): ${unused.map((w) => w.match ?? w.kind).join(', ')}`);
if (!results.length) failures.push({ address: '(none)', got: 'no address was checked', want: 'the inventories' });
process.exit(failures.length ? 1 : 0);
