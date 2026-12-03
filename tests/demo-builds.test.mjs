// The three hosted demo builds (public/wp-content/uploads/sites/2/<build>/, mirrored from the WordPress
// site by migration/demo-builds/mirror.mjs) come out of the real Worker exactly as the manifests say, at
// the addresses WordPress serves them at today, and the language redirect never moves them.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { at, startTestWorker } from './helpers/worker.mjs';

const BASE = '/wp-content/uploads/sites/2';
const BUILDS = ['ts-gh-sponsors-demo', 'ts-jianpu-demo', 'osmd-braille-demo'];
const manifest = (build) => JSON.parse(readFileSync(at(`migration/demo-builds/${build}.manifest.json`), 'utf8'));

let site;
before(async () => (site = await startTestWorker()));
after(() => site.dispose());

const fetchRaw = async (p, headers = {}) => {
  const res = await fetch(site.base + p, { headers, redirect: 'manual' });
  return { status: res.status, headers: res.headers, buf: Buffer.from(await res.arrayBuffer()) };
};

for (const build of BUILDS) {
  describe(build, () => {
    const m = manifest(build);
    const files = [...m.files, ...m.fromSource];

    test('every file in the manifest is served byte for byte (SHA-256)', async () => {
      const bad = [];
      for (const f of files) {
        // index.html is the folder's page (see the next test for /index.html itself)
        const served = f.path === 'index.html' ? '' : f.path.split('/').map(encodeURIComponent).join('/');
        const r = await fetchRaw(`${BASE}/${build}/${served}`);
        if (r.status !== 200 || createHash('sha256').update(r.buf).digest('hex') !== f.sha256) bad.push(`${f.path} (${r.status})`);
      }
      assert.deepEqual(bad, []);
    });

    // The asset layer answers the folder with its index.html (200) and sends /index.html to the folder
    // (307; a rule in public/_redirects makes it one 301, see tests/redirects.test.mjs): same page, same query string. WordPress answers both with 200; the Worker can't change that
    // for a bypassed path, and a link or a bookmark ends on the same document either way.
    test('the folder answers 200; index.html reaches the same page; the bare folder name redirects to it', async () => {
      const folder = await fetchRaw(`${BASE}/${build}/`);
      assert.equal(folder.status, 200);
      const index = await fetchRaw(`${BASE}/${build}/index.html?zoom=2`);
      assert.ok([200, 301, 307, 308].includes(index.status), `index.html answers ${index.status}`);
      if (index.status !== 200) {
        assert.equal(index.headers.get('location'), `${BASE}/${build}/?zoom=2`, 'index.html goes to the folder, keeping the query');
        const followed = await fetchRaw(index.headers.get('location'));
        assert.ok(followed.status === 200 && followed.buf.equals(folder.buf));
      } else assert.ok(index.buf.equals(folder.buf));
      const bare = await fetchRaw(`${BASE}/${build}`);
      assert.ok([301, 307, 308].includes(bare.status) && bare.headers.get('location') === `${BASE}/${build}/`, `bare folder: ${bare.status} ${bare.headers.get('location')}`);
    });

    test('the language redirect never moves a build file', async () => {
      for (const lang of ['de-AT,de;q=0.9', 'ja', 'fr-FR', 'zh-CN']) {
        // with a `lang` cookie too (it always wins on pages), and with a query string as the frames send it
        const cookie = { 'accept-language': lang, cookie: 'lang=de' };
        for (const p of ['?zoom=2', 'index.html?zoom=2']) {
          const r = await fetchRaw(`${BASE}/${build}/${p}`, cookie);
          assert.ok(r.status === 200 || ((r.status === 301 || r.status === 307 || r.status === 308) && r.headers.get('location') === `${BASE}/${build}/?zoom=2`), `${p} with ${lang} and a lang cookie: ${r.status} ${r.headers.get('location')}`);
        }
        for (const p of ['', 'demo.min.js', 'samples/Land_der_Berge.musicxml']) {
          const r = await fetchRaw(`${BASE}/${build}/${p}`, { 'accept-language': lang });
          assert.equal(r.status, 200, `${p || 'folder'} with ${lang}`);
        }
        const index = await fetchRaw(`${BASE}/${build}/index.html`, { 'accept-language': lang });
        assert.ok(!/^\/(de|es|pt|fr|it|pl|zh|ja|ko)\//.test(index.headers.get('location') || ''), `index.html with ${lang} went to ${index.headers.get('location')}`);
      }
    });
  });
}
