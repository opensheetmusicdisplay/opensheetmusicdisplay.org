// public/_headers: the kit's baseline security block, the year-long cache on build assets and
// noindex on workers.dev addresses only.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startTestWorker, GOOGLEBOT, WORKERS_DEV } from './helpers/worker.mjs';

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

const SECURITY = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'geolocation=(), camera=(), microphone=(self)',
  'x-frame-options': 'SAMEORIGIN',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
};

test('headers: the baseline security block on pages, files and 404s', async () => {
  for (const p of ['/', '/de/', '/compare/', '/robots.txt', '/favicon.svg', '/no-such-page/']) {
    const res = await site.request(p, { ua: GOOGLEBOT });
    for (const [name, value] of Object.entries(SECURITY)) assert.equal(res.headers[name], value, `${p} ${name}`);
  }
  assert.equal((await site.request('/no-such-page/', { ua: GOOGLEBOT })).status, 404);
});

test('headers: build assets are cached for a year', async () => {
  const html = (await site.request('/', { ua: GOOGLEBOT })).body;
  const asset = html.match(/\/_astro\/[^"' )]+\.(?:css|js)/)?.[0];
  assert.ok(asset, 'the home page links an /_astro/ file');
  const res = await site.request(asset);
  assert.equal(res.status, 200);
  assert.equal(res.headers['cache-control'], 'public, max-age=31536000, immutable');
  const page = await site.request('/', { ua: GOOGLEBOT });
  assert.notEqual(page.headers['cache-control'], 'public, max-age=31536000, immutable');
});

test('headers: noindex on a workers.dev address only', async () => {
  for (const p of ['/', '/de/', '/compare/', '/robots.txt', '/showcases/']) {
    const onWorkersDev = await site.request(p, { ua: GOOGLEBOT, headers: { Host: WORKERS_DEV } });
    assert.equal(onWorkersDev.headers['x-robots-tag'], 'noindex', `${p} on ${WORKERS_DEV}`);
    const onDomain = await site.request(p, { ua: GOOGLEBOT, headers: { Host: 'opensheetmusicdisplay.org' } });
    assert.equal(onDomain.headers['x-robots-tag'], undefined, `${p} on opensheetmusicdisplay.org`);
  }
});
