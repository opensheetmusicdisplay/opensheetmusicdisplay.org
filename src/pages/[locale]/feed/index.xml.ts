/**
 * /<lang>/feed/: the RSS feed of a language's translated blog posts. The kit's build check wants
 * every post page to link a feed that lists it, one feed per language with posts (kit README,
 * "Feeds"). A translated post (src/content/blog/<lang>/<slug>.md) links its language's feed, and
 * this feed lists that language's translations only, newest first, the ten newest at most.
 *
 * /feed/ stays English (src/pages/feed/index.xml.ts): two Zapier zaps recognize its items by guid,
 * and a translation there would go out to the social channels once more per language. No zap
 * reads this feed. An item's guid here is the translation's own address, never the English
 * post's guid. Dates, author and picture are the English post's; headline, description, the
 * picture's description and the text are the translation's. A language without a translated post
 * has no feed. Built to /<lang>/feed/index.xml; the Worker answers /<lang>/feed/ with it, as
 * application/rss+xml (worker/routes/feed.ts).
 */
import type { APIRoute } from 'astro';
import { getPosts, postPath, feedOf, FEED_ITEMS, type Post } from '../../blog/_posts';
import { authorName } from '../../../data/authors';
import { defaultLocale, locales, localeInfo, localizePath, hasPage, type Locale } from '../../../i18n/locales';
import { translationOf, localizeHtml, headingIds } from '../../../i18n/content';
import { localized } from '../../../i18n/messages';
import home from '../../../i18n/en/home';
import { absolutize } from '../../feed/_absolutize';
import { esc, cdata } from '../../feed/_xml';
import { abs, featured } from '../../feed/_featured';

export async function getStaticPaths() {
  const posts = await getPosts();
  return locales
    .filter((locale) => locale !== defaultLocale)
    .map((locale) => ({ locale, posts: posts.filter((p) => hasPage(postPath(p), locale)).slice(0, FEED_ITEMS) }))
    .filter(({ posts }) => posts.length > 0)
    .map(({ locale, posts }) => ({ params: { locale }, props: { locale, posts } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { locale, posts } = props as { locale: Locale; posts: Post[] };
  const items = await Promise.all(
    posts.map(async (p) => {
      const t = await translationOf('blogTranslations', p.id, locale);
      if (!t) throw new Error(`feed: ${p.id} has no translation in ${locale}`);
      const url = abs(localizePath(postPath(p), locale));
      const { img, enclosure } = featured(p, t.data.imageAlt);
      const html = absolutize(localizeHtml(t.rendered?.html ?? '', locale, headingIds(p)), url);
      if (!html) throw new Error(`feed: ${t.id}: no rendered HTML`);
      return [
        '    <item>',
        `      <title>${esc(t.data.title)}</title>`,
        `      <link>${esc(url)}</link>`,
        `      <dc:creator>${cdata(authorName(p.data.author))}</dc:creator>`,
        `      <pubDate>${p.data.date.toUTCString()}</pubDate>`,
        `      <guid isPermaLink="true">${esc(url)}</guid>`,
        `      <description>${cdata(`${img}<p>${esc(t.data.description)}</p>`)}</description>`,
        `      <content:encoded>${cdata(img + (img ? '\n' : '') + html)}</content:encoded>`,
        ...(enclosure ? [`      ${enclosure}`] : []),
        '    </item>',
      ].join('\n');
    })
  );
  const feed = feedOf(locale);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${esc(feed.title)}</title>`,
    `    <atom:link href="${esc(abs(feed.path))}" rel="self" type="application/rss+xml" />`,
    `    <link>${esc(abs(localizePath('/', locale)))}</link>`,
    `    <description>${esc(localized(home, 'home', locale).description)}</description>`,
    `    <lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>`,
    `    <language>${localeInfo[locale].htmlLang}</language>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
