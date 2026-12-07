// The blog's <head>, on the built pages: /blog/ and every post link the feed, and every post says
// og:type "article" with its published and modified time and author, taken from the same values as
// its schema.org BlogPosting, which sits in the head once (src/components/pages/BlogPost.astro,
// through the layout's SeoHead props). A translated post (/<lang>/blog/<slug>/) has the English
// post's dates and author, its own words, names its language and its English original, and links its
// language's feed (/<lang>/feed/), never /feed/, which stays English for the zaps.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { assertFreshBuild, at } from './helpers/worker.mjs';
import { authorName } from '../src/data/authors.ts';
import { otherLanguages, frontMatter } from '../src/i18n/pages.mjs';
import { localeInfo } from '../src/i18n/locales.ts';

assertFreshBuild();
const FEED = 'https://opensheetmusicdisplay.org/feed/';
const head = (html) => html.slice(0, html.indexOf('</head>'));
const body = (html) => html.slice(html.indexOf('</head>'));
const meta = (html, property) =>
  [...head(html).matchAll(/<meta\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => tag.includes(`property="${property}"`) || tag.includes(`name="${property}"`))
    .map((tag) => tag.match(/content="([^"]*)"/)?.[1]);
const feedLinks = (part) => [...part.matchAll(/<link\b[^>]*type="application\/rss\+xml"[^>]*>/g)].map(([tag]) => tag);
const graphs = (part) =>
  [...part.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));

const posts = readdirSync(at('dist/blog'), { withFileTypes: true })
  .filter((e) => e.isDirectory() && existsSync(at(`dist/blog/${e.name}/index.html`)))
  .map((e) => e.name);

test('the feed the blog links is in the build', () => {
  assert.ok(existsSync(at('dist/feed/index.xml')));
});

test('/blog/ links the feed in its head, once, and is no article', () => {
  const html = readFileSync(at('dist/blog/index.html'), 'utf8');
  const links = feedLinks(head(html));
  assert.equal(links.length, 1);
  assert.match(links[0], new RegExp(`href="${FEED}"`));
  assert.match(links[0], /title="[^"]+"/);
  assert.deepEqual(feedLinks(body(html)), []);
  assert.deepEqual(meta(html, 'og:type'), ['website']);
});

test('every post: feed link, og:type article with its times and author, the BlogPosting in the head', () => {
  assert.ok(posts.length >= 30, `only ${posts.length} posts built`);
  for (const slug of posts) {
    const html = readFileSync(at(`dist/blog/${slug}/index.html`), 'utf8');
    const where = `/blog/${slug}/`;
    const links = feedLinks(head(html));
    assert.equal(links.length, 1, `${where}: feed links in the head`);
    assert.match(links[0], new RegExp(`href="${FEED}"`), where);
    assert.deepEqual(feedLinks(body(html)), [], `${where}: a feed link outside the head`);

    const [posting, ...more] = graphs(head(html)).filter((g) => g['@type'] === 'BlogPosting');
    assert.ok(posting, `${where}: no BlogPosting in the head`);
    assert.equal(more.length, 0, `${where}: more than one BlogPosting`);
    assert.deepEqual(graphs(body(html)), [], `${where}: JSON-LD outside the head`);
    assert.equal(posting.url, `https://opensheetmusicdisplay.org${where}`);
    assert.equal(posting['@id'], `${posting.url}#article`);

    assert.deepEqual(meta(html, 'og:type'), ['article'], where);
    assert.deepEqual(meta(html, 'article:published_time'), [posting.datePublished], where);
    assert.deepEqual(meta(html, 'article:modified_time'), [posting.dateModified], where);
    const front = readFileSync(at(`src/content/blog/${slug}.md`), 'utf8').split(/^---$/m)[1];
    assert.equal(posting.author.name, authorName(front.match(/^author: "(.+)"$/m)?.[1]), `${where}: JSON-LD author is the mapped name`);
    assert.deepEqual(meta(html, 'article:author'), [posting.author.name], where);
    assert.deepEqual(meta(html, 'author'), [posting.author.name], where);
    assert.ok(!Number.isNaN(Date.parse(posting.datePublished)), `${where}: datePublished`);
    if (posting.articleSection) assert.deepEqual(meta(html, 'article:section'), [posting.articleSection], where);
  }
});

/** Every translated post in the build, as [language, slug]. */
const translated = otherLanguages.flatMap((l) =>
  existsSync(at(`dist/${l}/blog`))
    ? readdirSync(at(`dist/${l}/blog`), { withFileTypes: true })
        .filter((e) => e.isDirectory() && existsSync(at(`dist/${l}/blog/${e.name}/index.html`)))
        .map((e) => [l, e.name])
    : []
);

test('every translated post: its words and language, the English post\'s dates, author and picture, its language\'s feed', () => {
  assert.ok(translated.length > 0, 'no translated post built');
  assert.ok(!otherLanguages.some((l) => existsSync(at(`dist/${l}/blog/index.html`))), 'no /<lang>/blog/ index: the index stays English');
  for (const [lang, slug] of translated) {
    const where = `/${lang}/blog/${slug}/`;
    const html = readFileSync(at(`dist${where}index.html`), 'utf8');
    const [original] = graphs(head(readFileSync(at(`dist/blog/${slug}/index.html`), 'utf8'))).filter((g) => g['@type'] === 'BlogPosting');
    const [posting, ...more] = graphs(head(html)).filter((g) => g['@type'] === 'BlogPosting');
    assert.ok(posting && original, `${where}: a BlogPosting here and on the English post`);
    assert.equal(more.length, 0, `${where}: more than one BlogPosting`);
    assert.match(html, new RegExp(`<html lang="${localeInfo[lang].htmlLang}"`), where);
    assert.equal(posting.url, `https://opensheetmusicdisplay.org${where}`);
    assert.equal(posting['@id'], `${posting.url}#article`);
    assert.equal(posting.inLanguage, localeInfo[lang].htmlLang, `${where}: inLanguage`);
    assert.deepEqual(posting.translationOfWork, { '@id': original['@id'] }, `${where}: translated from the English post`);
    const { data } = frontMatter(readFileSync(at(`src/content/blog/${lang}/${slug}.md`), 'utf8'));
    assert.equal(posting.headline, data.title, `${where}: the translated headline`);
    assert.equal(posting.description, data.description, `${where}: the translated description`);
    for (const key of ['datePublished', 'dateModified', 'author', 'publisher', 'image', 'articleSection', 'keywords']) {
      assert.deepEqual(posting[key], original[key], `${where}: ${key} as on the English post`);
    }
    assert.deepEqual(meta(html, 'og:type'), ['article'], where);
    assert.deepEqual(meta(html, 'article:published_time'), [posting.datePublished], where);
    assert.deepEqual(meta(html, 'article:modified_time'), [posting.dateModified], where);
    const links = feedLinks(head(html));
    assert.equal(links.length, 1, `${where}: its language's feed, linked once in the head`);
    assert.match(links[0], new RegExp(`href="https://opensheetmusicdisplay\\.org/${lang}/feed/"`), where);
    assert.ok(existsSync(at(`dist/${lang}/feed/index.xml`)), `${where}: /${lang}/feed/ is in the build`);
  }
});

test('pages outside the blog stay websites without a BlogPosting', () => {
  for (const page of ['index.html', 'docs/index.html', 'sponsor/index.html']) {
    const html = readFileSync(at(`dist/${page}`), 'utf8');
    assert.deepEqual(meta(html, 'og:type'), ['website'], page);
    assert.ok(!html.includes('"BlogPosting"'), page);
  }
});
