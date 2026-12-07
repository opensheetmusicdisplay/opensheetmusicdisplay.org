/**
 * /feed/: the RSS feed WordPress served at the same address, for today's subscribers and two Zapier
 * zaps (OSMD blog to social media, and the Discord announcement) that poll it.
 *
 * What the automation reads, as WordPress wrote it:
 *  - `guid`: an item is recognized by it. WordPress wrote `<guid isPermaLink="false">` with the
 *    post's own guid (`https://opensheetmusicdisplay.org/?p=4445`), not its address, so every item
 *    keeps that guid; new guids would make the zaps post all old posts again.
 *  - `content:encoded`: the post's full HTML. The social posts quote text that only it has.
 *  - `category`: WordPress lists the post's categories and then its tags, all as `category`.
 *  - the featured image as an `<img>` at the top of both `description` and `content:encoded`
 *    (feed readers and the zaps take the picture from there), and `dc:creator`.
 * Added on top: an `<enclosure>` for the featured image. Every link and image is an absolute
 * address, as in WordPress: a feed is read away from the site, a relative address goes nowhere.
 * WordPress's `comments` and `slash:comments` are left out: this site has no comments.
 *
 * Like WordPress it lists the 10 newest posts. The file is built to /feed/index.xml; the Worker
 * answers /feed/ with it (worker/routes/feed.ts), as application/rss+xml. It lists English posts
 * only: a translated post is in its language's feed, /<lang>/feed/ (src/pages/[locale]/feed/index.xml.ts).
 */
import { getPosts, postPath, FEED_ITEMS } from '../blog/_posts';
import { blogStrings } from '../blog/_strings';
import { site } from '../../site.config';
import { authorName } from '../../data/authors';
import { absolutize } from './_absolutize';
import { esc, cdata } from './_xml';
import { abs, featured } from './_featured';

export const GET = async () => {
  const posts = (await getPosts()).slice(0, FEED_ITEMS);
  const items = posts.map((p) => {
    const url = abs(postPath(p));
    const { img, enclosure } = featured(p);
    const html = absolutize(p.rendered?.html ?? '', url);
    if (!html) throw new Error(`feed: ${p.id}: no rendered HTML`);
    const excerpt = `<p>${esc(p.data.description)}</p>\n<p>The post <a href="${esc(url)}">${esc(p.data.title)}</a> appeared first on <a href="${esc(site.url)}">${esc(blogStrings.feedTitle)}</a>.</p>`;
    return [
      '    <item>',
      `      <title>${esc(p.data.title)}</title>`,
      `      <link>${esc(url)}</link>`,
      `      <dc:creator>${cdata(authorName(p.data.author))}</dc:creator>`,
      `      <pubDate>${p.data.date.toUTCString()}</pubDate>`,
      ...[...p.data.categories, ...p.data.tags].map((c) => `      <category>${cdata(c)}</category>`),
      `      <guid isPermaLink="false">${esc(p.data.guid)}</guid>`,
      `      <description>${cdata(img + excerpt)}</description>`,
      `      <content:encoded>${cdata(img + (img ? '\n' : '') + html)}</content:encoded>`,
      ...(enclosure ? [`      ${enclosure}`] : []),
      '    </item>',
    ].join('\n');
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${esc(blogStrings.feedTitle)}</title>`,
    `    <atom:link href="${esc(abs('/feed/'))}" rel="self" type="application/rss+xml" />`,
    `    <link>${esc(abs('/'))}</link>`,
    `    <description>${esc(blogStrings.feedDescription)}</description>`,
    ...(posts.length ? [`    <lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>`] : []),
    '    <language>en-US</language>',
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
