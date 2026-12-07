// The Worker's answers for old WordPress addresses that _redirects can't give (worker/routes/legacy.ts):
// short links by id, query-string archives and feeds, and the plain 410 for a WordPress install's
// login, XML-RPC and API addresses.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { startTestWorker, at } from './helpers/worker.mjs';

let site;
before(async () => (site = await startTestWorker()));
after(() => site?.dispose());

const ids = JSON.parse(readFileSync(at('worker/routes/legacy-ids.json'), 'utf8'));

test('legacy: the id list has every post and page of the old site', () => {
  // 41 posts and 37 pages in the public REST list of 2026-11-21; the export's list may add ids.
  assert.ok(Object.keys(ids.posts).length >= 41);
  assert.ok(Object.keys(ids.pages).length >= 37);
  assert.equal(ids.posts['4445'], '/blog/opensheetmusicdisplay-2-3-0-released-13-faster-rendering-with-dramatically-less-memory/');
  assert.equal(ids.pages['247'], '/', 'the old home page');
  assert.equal(ids.pages['817'], '/custom-development/#contact', 'a page that moved goes to where it moved');
});

/** [what, address, request options, status, Location] */
const cases = [
  ['__proto__ is no id', '/?p=__proto__', {}, 404],
  ['constructor is no id', '/?p=constructor', {}, 404],
  ['toString is no id', '/?page_id=toString', {}, 404],
  ['hasOwnProperty is no id', '/?p=hasOwnProperty', {}, 404],
  ['an id with letters is no id', '/?p=12abc', {}, 404],
  ['a month archive path', '/blog/2021/07/', {}, 301, '/blog/'],
  ['a day archive path', '/blog/2021/07/01/', {}, 301, '/blog/'],
  ['a year archive without its slash', '/blog/2021', {}, 301, '/blog/'],
  ['a post feed', '/blog/jianpu-mode/feed/', {}, 301, '/blog/jianpu-mode/'],
  ['a post embed', '/blog/jianpu-mode/embed/', {}, 301, '/blog/jianpu-mode/'],
  ['the feed of a dropped post', '/blog/10-ideas-for-nfts-in-classical-music/feed/', {}, 301, '/blog/'],
  ['the feed of no post', '/blog/no-such-post/feed/', {}, 404],
  ['an upper-case page spelling is one hop to the lower-case page', '/Docs/', {}, 301, '/docs/'],
  ['an upper-case spelling keeps the query', '/Docs/?x=1', {}, 301, '/docs/?x=1'],
  ['an upper-case spelling of a moved page is the rule\'s own 301 (no chain)', '/Contact/', {}, 301, '/custom-development/#contact'],
  ['an upper-case spelling of a post', '/blog/Jianpu-Mode/', {}, 301, '/blog/jianpu-mode/'],
  ['an upper-case address that exists in no case stays 404', '/No-Such-Page/', {}, 404],
  ['the demo build keeps its own case: no redirect for a file', '/wp-content/uploads/sites/2/ts-gh-sponsors-demo/Index.html', {}, 404],
  ['a post by id', '/?p=4445', {}, 301, ids.posts['4445']],
  ['a post by id on index.php', '/index.php?p=629', {}, 301, ids.posts['629']],
  ['a dropped post goes to the blog index', '/?p=3587', {}, 301, '/blog/'],
  ['a page by id', '/?page_id=817', {}, 301, '/custom-development/#contact'],
  ['a page that moved off the site', '/?page_id=992', {}, 301, 'https://osmd-wp.com/'],
  ['an id is also a page id for ?p=', '/?p=817', {}, 301, '/custom-development/#contact'],
  ['the rest of the query is dropped', '/?p=629&utm_source=x', {}, 301, ids.posts['629']],
  ['with a language header', '/?p=629', { headers: { 'Accept-Language': 'de' } }, 301, ids.posts['629']],
  ['with the language cookie', '/?p=629', { headers: { Cookie: 'lang=ja' } }, 301, ids.posts['629']],
  ['HEAD', '/?p=629', { method: 'HEAD' }, 301, ids.posts['629']],
  ['an unknown id is a 404', '/?p=999999', {}, 404],
  ['a non-numeric id is a 404', '/?p=abc', {}, 404],
  ['an attachment id is a 404', '/?attachment_id=4469', {}, 404],
  ['feed=rss2', '/?feed=rss2', {}, 301, '/feed/'],
  ['feed=atom', '/?feed=atom', {}, 301, '/feed/'],
  ['an author archive', '/?author=1', {}, 301, '/blog/'],
  ['a category archive', '/?cat=9', {}, 301, '/blog/'],
  ['a tag archive', '/?tag=osmd', {}, 301, '/blog/'],
  ['a page-number archive', '/?paged=2', {}, 301, '/blog/'],
  ['a month archive', '/?m=202101', {}, 301, '/blog/'],
  ['index.php without a query', '/index.php', {}, 301, '/'],
  ['the home page with a query that is none of ours', '/?ref=newsletter', {}, 200],
  ['a search is left alone', '/?s=osmd', {}, 200],
  ['/<language>/blog/ goes to the English blog index, a 302 (the index stays English)', '/fr/blog/', {}, 302, '/blog/'],
  ['/<language>/blog without the slash', '/ja/blog', {}, 302, '/blog/'],
  ['a post under /<language>/blog/ goes to the same post, while it has no translation (a 302: one may come)', '/de/blog/jianpu-mode/', {}, 302, '/blog/jianpu-mode/'],
  ['a translated post is its own page (src/content/blog/<lang>/)', '/de/blog/new-osmd-website/', {}, 200],
  ['a translated post in Korean too', '/ko/blog/new-osmd-website/', {}, 200],
  ['a translated post without its slash gets it from the build', '/ja/blog/new-osmd-website', {}, 307, '/ja/blog/new-osmd-website/'],
  ['a translated post follows the language picked in the menu, like every page', '/de/blog/new-osmd-website/', { headers: { Cookie: 'lang=en' } }, 302, '/blog/new-osmd-website/'],
  ['and the other way round', '/blog/new-osmd-website/', { headers: { Cookie: 'lang=pl' } }, 302, '/pl/blog/new-osmd-website/'],
  ['an English post without a translation stays English for the menu\'s pick', '/blog/jianpu-mode/', { headers: { Cookie: 'lang=pl' } }, 200],
  ['the old feed address of a translated post goes to the blog index', '/de/blog/new-osmd-website/feed/', {}, 302, '/blog/'],
  ['a post that is not ours goes to the blog index', '/es/blog/no-such-post/', {}, 302, '/blog/'],
  ['deeper under /<language>/blog/', '/pt/blog/page/2/', {}, 302, '/blog/'],
  ['HEAD under /<language>/blog/', '/zh/blog/', { method: 'HEAD' }, 302, '/blog/'],
  ['the English blog is not touched', '/blog/', {}, 200],
  ['a language that is not ours is not touched', '/xx/blog/', {}, 404],
  ['a POST to /<language>/blog/ is left alone', '/fr/blog/', { method: 'POST', data: '' }, null],
  ['a POST to the home page is left alone', '/?p=629', { method: 'POST', data: '' }, null],
];
for (const [what, address, options, status, location] of cases) {
  test(`legacy: ${what} (${address})`, async () => {
    const res = await site.request(address, options);
    if (status !== null) assert.equal(res.status, status, `${address} answers ${res.status}`);
    else assert.notEqual(res.status, 301, `${address} answers ${res.status}`);
    if (location) assert.equal(res.headers.location, location);
    if (status === 404) assert.match(res.headers['content-type'] ?? '', /text\/html/, 'the site\'s own 404 page');
  });
}

const gone = ['/wp-login.php', '/xmlrpc.php', '/wp-cron.php', '/wp-comments-post.php', '/wp-signup.php', '/wp-admin/', '/wp-admin/admin-ajax.php', '/wp-json/', '/wp-json/wp/v2/posts', '/wp-includes/js/jquery/jquery.js', '/wp-content/plugins/akismet/readme.txt', '/wp-content/themes/astra/style.css', '/readme.html', '/anything/at/all.php'];
for (const address of gone) {
  test(`legacy: ${address} is 410 Gone for every method`, async () => {
    for (const method of ['GET', 'HEAD', 'POST']) {
      const res = await site.request(address, { method, ...(method === 'POST' ? { data: 'x=1' } : {}) });
      assert.equal(res.status, 410, `${method} ${address}`);
      assert.match(res.headers['content-type'], /text\/plain/);
      assert.equal(res.headers['x-robots-tag'], 'noindex');
      assert.ok(!res.headers.location, 'no redirect to the home page');
      if (method === 'GET') assert.ok(res.body.length < 20, 'a few bytes, not the 404 page');
    }
  });
}

test('legacy: the attachment page of an image goes to the image\'s new file', async () => {
  const [page, target] = Object.entries(ids.attachmentPages)[0];
  const res = await site.request(page);
  assert.equal(res.status, 301);
  assert.equal(res.headers.location, target);
  assert.equal((await site.request(target)).status, 200, 'the file is there');
  assert.equal((await site.request(page.slice(0, -1))).status, 301, 'without the slash too');
});

test('legacy: uploads, the funding manifest and the build are not touched', async () => {
  for (const address of ['/funding.json', '/.well-known/funding-manifest-urls', '/robots.txt', '/sitemap-index.xml', '/llms.txt']) {
    assert.equal((await site.request(address)).status, 200, address);
  }
  assert.equal((await site.request('/wp-content/uploads/sites/2/nothing.png')).status, 404);
  assert.equal((await site.request('/wp-content/uploadsx.php')).status, 410);
});
