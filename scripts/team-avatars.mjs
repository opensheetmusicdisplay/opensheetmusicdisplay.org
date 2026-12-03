// Fetches the GitHub profile pictures of the team on /about/#team into src/assets/team/<login>.<ext>,
// where Astro's image pipeline picks them up (src/components/pages/About.astro). The pictures are
// committed and served from this site: nothing loads from GitHub in a visitor's browser, as the
// privacy policy says. Run it again when someone changes their picture, then build and commit:
//
//   npm run team:avatars                  all four
//   npm run team:avatars -- bukaznik      one or more logins
//
// https://github.com/<login>.png?size=200 redirects to GitHub's avatar host; fetch follows it.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** The GitHub logins of the team, in the order of the cards in About.astro. */
export const TEAM_LOGINS = ['sschmidTU', 'bukaznik', 'denyp96', 'fredmeister77'];

const SIZE = 200;
const TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, '../src/assets/team');

const args = process.argv.slice(2);
const logins = args.length ? args : TEAM_LOGINS;
const unknown = logins.filter((l) => !TEAM_LOGINS.includes(l));
if (unknown.length) {
  console.error(`not on the team: ${unknown.join(', ')} (add the login to TEAM_LOGINS and to About.astro first)`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
let failed = 0;
for (const login of logins) {
  const url = `https://github.com/${login}.png?size=${SIZE}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'site-build-script' }, redirect: 'follow' });
    const type = (res.headers.get('content-type') ?? '').split(';')[0].trim();
    if (!res.ok || !TYPES[type]) throw new Error(`HTTP ${res.status}, ${type || 'no content type'}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    // One file per login: drop an older picture in another format first.
    for (const f of readdirSync(dir)) if (f.replace(/\.[^.]+$/, '') === login) rmSync(path.join(dir, f));
    const file = path.join(dir, `${login}.${TYPES[type]}`);
    writeFileSync(file, bytes);
    console.log(`${login}: ${path.relative(process.cwd(), file)} (${bytes.length} bytes)`);
  } catch (err) {
    failed++;
    console.error(`${login}: ${url} failed: ${err.message}`);
  }
}
if (failed) process.exit(1);
