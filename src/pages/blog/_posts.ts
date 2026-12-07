import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, localeInfo, type Locale } from '../../i18n/locales';
import { blogStrings } from './_strings';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts never reach the build. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** The post's address: its file name is its slug, trailing slash included. */
export const postPath = (post: Post) => `/blog/${post.id}/`;

/** How many posts the feed lists: WordPress's default, so the feed looks as it does today. */
export const FEED_ITEMS = 10;

/**
 * The feed a post's page links, by the page's language. English: /feed/, the feed WordPress served,
 * which lists English posts only (two zaps recognize its items by guid). Another language:
 * /<lang>/feed/, which lists that language's translated posts only (src/pages/[locale]/feed/index.xml.ts).
 * The kit's build check wants every post page to link a feed that lists it.
 */
export const feedOf = (locale: Locale) =>
  locale === defaultLocale
    ? { path: '/feed/', title: blogStrings.feedTitle }
    : { path: `/${locale}/feed/`, title: `${blogStrings.feedTitle} (${localeInfo[locale].name})` };

/**
 * "November 7, 2026" (the site is American English), in Vienna time as WordPress counted the day, so it
 * doesn't move with the build machine. A translated post writes the date as its language does
 * ("7. November 2026", "2026年11月7日"), by the page's language tag.
 */
export const formatDate = (d: Date, locale: Locale = defaultLocale) =>
  d.toLocaleDateString(locale === defaultLocale ? 'en-US' : localeInfo[locale].htmlLang, { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Europe/Vienna' });
