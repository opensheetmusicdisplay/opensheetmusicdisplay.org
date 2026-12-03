// Asks the live WordPress site what each inventoried address answers today (status and
// Location, redirects not followed), read-only, one GET at a time with a pause between, a plain
// client name as user agent. Adds `liveToday` to every entry of the four data files and writes
// them back; entries that already have one are skipped unless --force.
//   node migration/inventory/probe-live.mjs [--force] [--pause 300]
// Run it before the cutover only for the record: after DNS moves, it would ask the new site.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const force = process.argv.includes('--force');
const pauseArg = process.argv.indexOf('--pause');
const pause = pauseArg > 0 ? Number(process.argv[pauseArg + 1]) : 300;
const today = new Date().toISOString().slice(0, 10);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = 'https://opensheetmusicdisplay.org';

for (const [file, key] of [['urls.json', 'path'], ['uploads.json', 'path'], ['external-links.json', 'path'], ['technical.json', 'address']]) {
  const data = JSON.parse(readFileSync(path.join(here, file), 'utf8'));
  const seen = new Map();
  let probed = 0;
  for (const e of data.entries) {
    if ((e.liveToday && !force) || e.kind === 'attachment-page') continue; // attachment pages: 2 sampled by hand, not 346 requests
    const address = e[key];
    if (!seen.has(address)) {
      let result;
      try {
        const res = await fetch(BASE + address, { redirect: 'manual', headers: { 'User-Agent': 'osmd-url-inventory' } });
        result = { status: res.status, ...(res.headers.get('location') ? { location: res.headers.get('location') } : {}), checked: today };
        await res.body?.cancel();
      } catch (error) {
        result = { status: 0, error: String(error.cause?.code ?? error.message), checked: today };
      }
      seen.set(address, result);
      probed++;
      await sleep(pause);
    }
    e.liveToday = seen.get(address);
  }
  writeFileSync(path.join(here, file), JSON.stringify(data, null, 1) + '\n');
  console.log(`${file}: ${probed} requests`);
}
