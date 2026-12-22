/**
 * Translated Markdown (guides, the `pages` collection, showcase entries, blog posts): the English
 * entry it belongs to, and its HTML made to fit the site.
 *
 * A translation keeps every link exactly as the English has it (tests/i18n-translations.test.mjs
 * checks that), and `localizeHtml` points the site's own links at the language's page where the
 * language has it (else the English page stays). Heading anchors are the English ones in every
 * language, so /de/docs/faq/#how-fast-does-osmd-render works like the English address: the
 * translation has the same headings in the same order (also checked), and each heading gets the
 * id of its English counterpart.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { defaultLocale, hasPage, localizePath, type Locale } from './locales';

type Translated = 'docsTranslations' | 'pagesTranslations' | 'showcaseTranslations' | 'blogTranslations';

/** The translation of an English entry (by its id: "getting-started", "en/faq", "moonpiano", "new-osmd-website"), if the language has one. */
export async function translationOf<C extends Translated>(
  collection: C,
  englishId: string,
  locale: Locale
): Promise<CollectionEntry<C> | undefined> {
  if (locale === defaultLocale) return undefined;
  const id = `${locale}/${englishId.replace(/^en\//, '')}`;
  return (await getCollection(collection)).find((e) => e.id === id) as CollectionEntry<C> | undefined;
}

/**
 * A page of the `pages` collection, by its English id ("en/music-xml-audio-player"), as a link: its
 * own title and its address in the language, or the English page (`english`) where the language
 * lacks it. No words of its own to translate.
 */
export async function pageLink(englishId: string, locale: Locale): Promise<{ title: string; href: string; english: boolean }> {
  const entry = await getEntry('pages', englishId);
  if (!entry) throw new Error(`src/content/pages/${englishId}.md does not exist`);
  const { permalink, title } = entry.data;
  const translation = hasPage(permalink, locale) ? await translationOf('pagesTranslations', englishId, locale) : undefined;
  return {
    title: translation?.data.title ?? title,
    href: localizePath(permalink, locale),
    english: locale !== defaultLocale && !translation,
  };
}

/** Every translation in a collection, as { locale, englishId, entry }. */
export async function translations<C extends Translated>(collection: C, englishPrefix = '') {
  return (await getCollection(collection)).map((entry) => {
    const [locale, ...rest] = entry.id.split('/');
    return { locale: locale as Locale, englishId: englishPrefix + rest.join('/'), entry: entry as CollectionEntry<C> };
  });
}

/**
 * The translated HTML with the English heading ids (by position) and the site's own links in the
 * language. `englishIds` are the English entry's heading slugs (rendered.metadata.headings).
 */
export function localizeHtml(html: string, locale: Locale, englishIds: readonly string[]): string {
  let i = 0;
  const withIds = html.replace(/<h([1-6])([^>]*?) id="[^"]*"/g, (whole, level: string, attrs: string) => {
    const id = englishIds[i++];
    return id === undefined ? whole : `<h${level}${attrs} id="${id}"`;
  });
  return withIds.replace(/(<a\b[^>]*?\bhref=")(\/(?!\/)[^"]*)"/g, (_, start: string, href: string) => `${start}${localizePath(href, locale)}"`);
}

/** The heading slugs of a rendered entry, in order. */
export function headingIds(entry: { rendered?: { metadata?: Record<string, unknown> } }): string[] {
  const headings = (entry.rendered?.metadata?.headings ?? []) as { slug: string }[];
  return headings.map((h) => h.slug);
}
