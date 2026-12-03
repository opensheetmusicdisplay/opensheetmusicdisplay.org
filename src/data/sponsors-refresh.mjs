// Writes src/data/sponsors-snapshot.json from GitHub's answer, with the same reading and the same
// filters as the build (src/data/sponsors.ts). The answer comes from gh, signed in as an
// organization owner with the read:org and read:user scopes, so no token passes through this script:
//
//   gh api graphql -f query="$(node src/data/sponsors-refresh.mjs --query)" | node src/data/sponsors-refresh.mjs
//
// The logos are the sponsors' public GitHub avatars, fetched without a token. `--out=<file>`
// writes somewhere else than the committed snapshot (tests/sponsors.test.mjs uses it).
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SPONSORS_QUERY, readSponsorsPage, readSnapshot, sortNames, withLogos } from './sponsors.ts';

if (process.argv.includes('--query')) {
  process.stdout.write(SPONSORS_QUERY);
  process.exit(0);
}

const out = process.argv.find((a) => a.startsWith('--out='))?.slice('--out='.length);
const page = readSponsorsPage(JSON.parse(readFileSync(0, 'utf8')));
if (page.next) throw new Error('more than 100 public sponsorships: page through them first');
const wall = await withLogos(page.entries);
const names = sortNames(page.names);
const snapshot = { asOf: new Date().toISOString().slice(0, 10), count: page.count, names, wall };
readSnapshot(snapshot); // the build must take what we write
const file = out ? resolve(out) : new URL('./sponsors-snapshot.json', import.meta.url);
writeFileSync(file, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(
  `sponsors-snapshot.json: ${snapshot.count} current sponsors, ${wall.length} on the wall, ${names.length} named, as of ${snapshot.asOf}`,
);
