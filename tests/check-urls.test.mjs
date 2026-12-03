// The rules of scripts/check-urls.mjs, proved on made-up answers: the checker must fail on a wrong
// target, a wrong fragment and a chain, and must excuse only the page that is missing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkAddress, findWait, sameTarget } from '../scripts/url-check.mjs';

const answer = (status, location) => ({ status, headers: location ? { location } : {}, body: '' });
/** A fake Worker: address -> answer; ids: page -> ids it has. */
const world = (table, ids = {}) => ({
  request: async (p) => table[p] ?? answer(404),
  pageHas: async (p, id) => (ids[p] ?? []).includes(id),
});
const redirect = (to) => ({ address: '/old/', decision: { action: 'redirect', to } });

test('check-urls: a correct 301 to a page that answers 200 passes', async () => {
  const r = await checkAddress(redirect('/new/'), world({ '/old/': answer(301, '/new/'), '/new/': answer(200) }));
  assert.equal(r.ok, true);
});

test('check-urls: a wrong target fails, even when a waits entry would match it', async () => {
  const r = await checkAddress(redirect('/blog/'), world({ '/old/': answer(301, '/blog/some-post/'), '/blog/some-post/': answer(404) }));
  assert.equal(r.ok, false);
  assert.equal(r.missing, undefined, 'not an excusable gap');
  assert.equal(findWait([{ match: '/blog/*', who: 'x' }], r.missing ?? [], {}), undefined);
});

test('check-urls: a wrong fragment fails', async () => {
  const r = await checkAddress(redirect('/about/#team'), world({ '/old/': answer(301, '/about/#licenses'), '/about/': answer(200) }, { '/about/': ['team', 'licenses'] }));
  assert.equal(r.ok, false);
  assert.equal(r.missing, undefined);
});

test('check-urls: a chain fails', async () => {
  for (const hop of [answer(301, '/third/'), answer(307, '/third/')]) {
    const r = await checkAddress(redirect('/new/'), world({ '/old/': answer(301, '/new/'), '/new/': hop }));
    assert.equal(r.ok, false);
    assert.equal(r.missing, undefined);
  }
});

test('check-urls: not a 301 fails (302, 200)', async () => {
  for (const first of [answer(302, '/new/'), answer(200)]) assert.equal((await checkAddress(redirect('/new/'), world({ '/old/': first, '/new/': answer(200) }))).ok, false);
});

test('check-urls: a missing target page is excused only by an entry that names it', async () => {
  const r = await checkAddress(redirect('/about/'), world({ '/old/': answer(301, '/about/') }));
  assert.equal(r.ok, false);
  assert.deepEqual(r.missing, ['/about/']);
  assert.ok(findWait([{ match: '/about/', who: 'the about page' }], r.missing, {}));
  assert.equal(findWait([{ match: '/blog/*', who: 'the blog' }], r.missing, {}), undefined);
});

test('check-urls: a missing anchor is excused only by the entry for that exact fragment', async () => {
  const r = await checkAddress(redirect('/community/#newsletter'), world({ '/old/': answer(301, '/community/#newsletter'), '/community/': answer(200) }, { '/community/': ['main'] }));
  assert.deepEqual(r.missing, ['/community/#newsletter']);
  assert.ok(findWait([{ match: '/community/#newsletter', who: 'x' }], r.missing, {}));
  assert.equal(findWait([{ match: '/community/', who: 'x' }], r.missing, {}), undefined);
});

test('check-urls: keep and file answer 200; a missing page is a gap, any other status a failure', async () => {
  const keep = { address: '/blog/x/', decision: { action: 'keep' } };
  assert.equal((await checkAddress(keep, world({ '/blog/x/': answer(200) }))).ok, true);
  assert.deepEqual((await checkAddress(keep, world({}))).missing, ['/blog/x/']);
  const redirected = await checkAddress(keep, world({ '/blog/x/': answer(301, '/blog/y/') }));
  assert.equal(redirected.ok, false);
  assert.equal(redirected.missing, undefined);
});

test('check-urls: gone is 410, nothing else', async () => {
  const gone = { address: '/wp-login.php', decision: { action: 'gone' } };
  assert.equal((await checkAddress(gone, world({ '/wp-login.php': answer(410) }))).ok, true);
  assert.equal((await checkAddress(gone, world({ '/wp-login.php': answer(301, '/') }))).ok, false);
  assert.equal((await checkAddress(gone, world({}))).ok, false);
});

test("check-urls: gone with status 404 is the site's own 404 (an attachment page of an image nobody uses)", async () => {
  const page = { address: '/blog/x/some-image/', decision: { action: 'gone', status: 404 } };
  assert.equal((await checkAddress(page, world({}))).ok, true);
  assert.equal((await checkAddress(page, world({ '/blog/x/some-image/': answer(410) }))).ok, false);
  assert.equal((await checkAddress(page, world({ '/blog/x/some-image/': answer(301, '/media/x.png') }))).ok, false);
});

test('check-urls: a kind-wide wait only covers entries of that kind', () => {
  assert.ok(findWait([{ kind: 'attachment-page', who: 'x' }], ['/anything/'], { kind: 'attachment-page' }));
  assert.equal(findWait([{ kind: 'attachment-page', who: 'x' }], ['/anything/'], { kind: 'feed' }), undefined);
});

test('check-urls: a query string may be passed on, a different path may not', () => {
  assert.ok(sameTarget('/dir/?zoom=2', '/dir/', '/dir/index.html?zoom=2'));
  assert.ok(!sameTarget('/other/?zoom=2', '/dir/', '/dir/index.html?zoom=2'));
  assert.ok(sameTarget('/custom-development/?x=1#contact', '/custom-development/#contact', '/contact/?x=1'));
  assert.ok(!sameTarget('/custom-development/#contact', '/custom-development/', '/contact/'));
});
