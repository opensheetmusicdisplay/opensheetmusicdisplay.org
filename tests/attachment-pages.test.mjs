// The attachment page of an old upload (/blog/<post>/<file>/) must go to the file the site has for
// it, in one 301, and answer the site's 404 only when the site has no such file. A kept file whose page
// is decided "gone" (the join once looked the bucket address up in a manifest keyed by other addresses)
// fails here.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { startTestWorker, at } from './helpers/worker.mjs';
import { decideTechnical } from '../migration/inventory/expectations.mjs';
import { attachmentTargets } from '../migration/inventory/kept-media.mjs';

const technical = JSON.parse(readFileSync(at('migration/inventory/technical.json'), 'utf8')).entries.filter((e) => e.kind === 'attachment-page');
const buckets = JSON.parse(readFileSync(at('migration/inventory/attachment-pages.json'), 'utf8')).pages;
const ids = JSON.parse(readFileSync(at('worker/routes/legacy-ids.json'), 'utf8')).attachmentPages;

const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) e.isDirectory() ? walk(path.join(dir, e.name)) : files.push(path.join(dir, e.name));
})(at('public/media'));
/** A name without extension, `-scaled`, size or edit suffix, written out again here and not imported, so the test does not share a mistake with kept-media.mjs. */
const loose = (name) => decodeURIComponent(name).toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/-e\d+$/, '').replace(/-scaled$/, '').replace(/-\d+x\d+$/, '');
const haveByLooseName = new Set(files.map((f) => loose(path.basename(f))));

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

test('every attachment page whose file the site has is decided media and listed for the Worker', () => {
  const targets = attachmentTargets();
  assert.ok(targets && targets.size > 100);
  for (const [page, target] of targets) {
    assert.ok(existsSync(at(`public${target}`)), `${page}: ${target} is in public/`);
    assert.equal(ids[page], target, `${page} is in legacy-ids.json`);
    assert.equal(decideTechnical({ kind: 'attachment-page', address: page }, []).action, 'media', page);
    assert.equal(technical.find((e) => e.address === page).decision.action, 'media', `${page}: technical.json says media`);
  }
  assert.equal(Object.keys(ids).length, targets.size, 'legacy-ids.json lists exactly these pages');
});

test('no attachment page is decided gone while the build holds a file of its name', () => {
  let gone = 0;
  for (const e of technical) {
    if (e.decision.action !== 'gone') continue;
    gone++;
    assert.equal(e.decision.status, 404, e.address);
    const name = buckets[e.address].split('/').pop();
    assert.ok(!haveByLooseName.has(loose(name)), `${e.address}: decided gone, but public/media has a file named like ${name}`);
  }
  assert.ok(gone > 0);
});

test('the pages named in review redirect in one hop to the file', async () => {
  for (const [page, target] of [
    ['/blog/osmd-braille-receives-netidee-funding/osmd-braille-netidee-at-web/', '/media/2025/11/OSMD-Braille-netidee.at-Web.png'],
    ['/blog/osmd-on-wordpress-shortcode-update/classic-editor/', '/media/2021/06/classic-editor.png'],
    ['/blog/blog-music-xml-introduction-comparison/backupread/', '/media/2021/07/BackupRead.gif'],
    ['/blog/osmd-0-7-1-with-its-brand-new-features/osmd-smartmockup/', '/media/2019/08/OSMD-SmartMockUp.jpeg'],
  ]) {
    const res = await site.request(page);
    assert.equal(res.status, 301, page);
    assert.equal(res.headers.location, target, page);
    assert.equal((await site.request(target)).status, 200, target);
  }
});

test('a page without a file answers the 404', async () => {
  const [page] = technical.find((e) => e.decision.action === 'gone') ? [technical.find((e) => e.decision.action === 'gone').address] : [];
  assert.equal((await site.request(page)).status, 404);
});

test('a dropped file (decisions.mjs, DROPPED_MEDIA): every old address answers the site\'s 404, none redirects to a file that is gone', async () => {
  const old = ['150x150', '300x158'].map((s) => `/wp-content/uploads/2021/01/joey-${s}.gif`);
  old.push('/wp-content/uploads/2021/01/joey-e1617790344134.gif', '/wp-content/uploads/2021/01/joey-e1617790344134-100x100.gif', '/wp-content/uploads/sites/2/2021/01/joey.gif', '/wp-content/uploads/sites/2/2021/01/joey-e1617790344134.gif', '/blog/audio-player-is-coming-in-2020/joey/', '/media/20240204221600/joey-e1617790344134.gif');
  for (const p of old) assert.equal((await site.request(p)).status, 404, p);
  for (const f of ['public/_redirects', 'worker/routes/legacy-ids.json', 'migration/wp-export/media-manifest.json']) assert.doesNotMatch(readFileSync(at(f), 'utf8'), /joey/i, `${f} no longer mentions the file`);
});
