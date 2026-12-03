// worker/routes/demo-samples.ts: the demos that run in their pages fetch their sample scores from
// samples/ next to the page; the route answers with the build's own file, byte for byte, and
// nothing outside the build's samples folder.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { at, startTestWorker } from './helpers/worker.mjs';
import { hasPage, locales, defaultLocale } from '../src/i18n/locales.ts';

const BASE = '/wp-content/uploads/sites/2';
const PAGES = { 'sponsors-ts-demo': 'ts-gh-sponsors-demo', 'jianpu-demo': 'ts-jianpu-demo', braille: 'osmd-braille-demo' };

let site;
before(async () => (site = await startTestWorker()));
after(() => site.dispose());

const get = async (p, headers = {}) => {
  const res = await fetch(site.base + p, { headers, redirect: 'manual' });
  return { status: res.status, headers: res.headers, buf: Buffer.from(await res.arrayBuffer()) };
};

for (const [page, build] of Object.entries(PAGES)) {
  test(`/demos/${page}/samples/ serves ${build}'s samples, byte for byte`, async () => {
    const file = page === 'braille' ? 'test_Braille_Accidentals.musicxml' : 'Land_der_Berge.musicxml';
    const want = readFileSync(at(`public${BASE}/${build}/samples/${file}`));
    const r = await get(`/demos/${page}/samples/${file}`);
    assert.equal(r.status, 200);
    assert.ok(r.buf.equals(want), 'not the build\'s file');
    // a name with a space, as the sample list has them
    const head = await fetch(`${site.base}/demos/${page}/samples/${encodeURIComponent(file)}`, { method: 'HEAD' });
    assert.equal(head.status, 200);
  });

  test(`/<lang>/demos/${page}/samples/ serves the same files in each language that has the page, and only there (never under /${defaultLocale}/)`, async () => {
    const file = page === 'braille' ? 'test_Braille_Accidentals.musicxml' : 'Land_der_Berge.musicxml';
    const want = readFileSync(at(`public${BASE}/${build}/samples/${file}`));
    for (const lang of locales) {
      const r = await get(`/${lang}/demos/${page}/samples/${file}`);
      if (lang === defaultLocale) {
        assert.ok(r.status !== 200 && !r.buf.equals(want), `/${lang}/ served the sample (${r.status}): English has no prefix`);
      } else if (hasPage(`/demos/${page}/`, lang)) {
        assert.equal(r.status, 200, lang);
        assert.ok(r.buf.equals(want), `${lang}: not the build's file`);
      } else assert.equal(r.status, 404, `${lang} has no ${page} page`);
    }
  });
}

test('the annotation layers below samples/ come through too', async () => {
  const p = 'annotations/Beethoven_AnDieFerneGeliebte_annotation_teacher.xml';
  const r = await get(`/demos/sponsors-ts-demo/samples/${p}`);
  assert.equal(r.status, 200);
  assert.ok(r.buf.equals(readFileSync(at(`public${BASE}/ts-gh-sponsors-demo/samples/${p}`))));
});

test('the language redirect never moves a sample', async () => {
  for (const lang of ['de-AT,de;q=0.9', 'ja']) {
    const r = await get('/demos/sponsors-ts-demo/samples/Land_der_Berge.musicxml', { 'accept-language': lang, cookie: 'lang=de' });
    assert.equal(r.status, 200, lang);
  }
});

test('nothing outside the samples folder, and only GET and HEAD', async () => {
  for (const p of [
    '/demos/sponsors-ts-demo/samples/../demo.min.js',
    '/demos/sponsors-ts-demo/samples/%2e%2e/demo.min.js',
    '/demos/sponsors-ts-demo/samples/..%2fdemo.min.js',
    '/demos/sponsors-ts-demo/samples//Land_der_Berge.musicxml',
    '/demos/sponsors-ts-demo/samples/no-such-file.musicxml',
  ]) {
    const r = await site.request(p);
    assert.ok(r.status === 404 || (r.status >= 300 && r.status < 400 && !/demo\.min\.js/.test(r.headers.location || '')), `${p}: ${r.status} ${r.headers.location || ''}`);
    assert.ok(!r.body.includes('webpack'), `${p} served a script`);
  }
  const post = await site.request('/demos/sponsors-ts-demo/samples/Land_der_Berge.musicxml', { method: 'POST', data: 'x=1' });
  assert.notEqual(post.status, 200);
});

test('the demo pages themselves are untouched by the route', async () => {
  for (const page of Object.keys(PAGES)) assert.equal((await get(`/demos/${page}/`)).status, 200);
});
