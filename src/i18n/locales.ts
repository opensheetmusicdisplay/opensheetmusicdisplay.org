/**
 * The site's languages and the paths between them, as on musicxml.tools.
 * English is served at the root with the URLs the site always had; every other
 * language mirrors the English paths under its own prefix (/de/sponsor/), with
 * the English slugs.
 *
 * Unlike musicxml.tools, a language need not have every page: which pages each
 * language has comes from the files on disk (src/i18n/pages.mjs), written at build
 * time to src/i18n/available.gen.ts. A page a language lacks has no address in it,
 * and links to it from that language's pages go to the English page.
 */
import { available } from './available.gen.ts';

export const locales = ['en', 'de', 'es', 'pt', 'fr', 'it', 'pl', 'zh', 'ja', 'ko'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

interface LocaleInfo {
  /** The language's own name, for the language menu. */
  name: string;
  /** The `lang` of the page: fonts, hyphenation and screen readers follow it. */
  htmlLang: string;
  /** For hreflang and the sitemap; one version per language, so no region. */
  hreflang: string;
  /** Open Graph locale. */
  og: string;
  /** For numbers: thousands separators as the language writes them. */
  numbers: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { name: 'English', htmlLang: 'en', hreflang: 'en', og: 'en_US', numbers: 'en-US' },
  de: { name: 'Deutsch', htmlLang: 'de', hreflang: 'de', og: 'de_DE', numbers: 'de-AT' },
  // Neutral Spanish, leaning Latin American, as on musicxml.tools.
  es: { name: 'Español', htmlLang: 'es', hreflang: 'es', og: 'es_ES', numbers: 'es' },
  // Brazilian Portuguese, for every Portuguese reader.
  pt: { name: 'Português', htmlLang: 'pt-BR', hreflang: 'pt', og: 'pt_BR', numbers: 'pt-BR' },
  fr: { name: 'Français', htmlLang: 'fr', hreflang: 'fr', og: 'fr_FR', numbers: 'fr' },
  it: { name: 'Italiano', htmlLang: 'it', hreflang: 'it', og: 'it_IT', numbers: 'it' },
  pl: { name: 'Polski', htmlLang: 'pl', hreflang: 'pl', og: 'pl_PL', numbers: 'pl' },
  // Simplified Chinese, for every Chinese reader until a Traditional version exists.
  zh: { name: '简体中文', htmlLang: 'zh-Hans', hreflang: 'zh', og: 'zh_CN', numbers: 'zh-CN' },
  ja: { name: '日本語', htmlLang: 'ja', hreflang: 'ja', og: 'ja_JP', numbers: 'ja' },
  ko: { name: '한국어', htmlLang: 'ko', hreflang: 'ko', og: 'ko_KR', numbers: 'ko' },
};

/** The other languages that have a page, by its English path (none for an English-only page). */
function othersWith(path: string): readonly string[] {
  return available[path] ?? [];
}

/** Every language a page exists in, English first, in the order of `locales`. */
export function languagesOf(path: string): Locale[] {
  const clean = path.split(/[?#]/)[0];
  if (/\.(xml|json|txt|png|svg|musicxml|mxl)$/.test(clean)) return [defaultLocale];
  const others = othersWith(clean);
  return locales.filter((l) => l === defaultLocale || others.includes(l));
}

/** Whether `locale` has the page at this English path. English has every page. */
export function hasPage(path: string, locale: Locale): boolean {
  return languagesOf(path).includes(locale);
}

/** The other languages that have this page: for a route's getStaticPaths. */
export function localesWith(path: string): Locale[] {
  return languagesOf(path).filter((l) => l !== defaultLocale);
}

/** English paths that at least one other language has. */
export const translatedPaths: readonly string[] = Object.keys(available).filter((p) => othersWith(p).length > 0);

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '');
}

/** The locale of a path: its first segment for a prefixed language, else English. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0];
  return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

/** The English path of any page: "/de/sponsor/" becomes "/sponsor/". */
export function basePath(pathname: string): string {
  const locale = localeFromPath(pathname);
  return locale === defaultLocale ? pathname : pathname.slice(locale.length + 1) || '/';
}

/** A page that exists in English only (no other language has it), and every file. */
export function isEnglishOnly(path: string): boolean {
  return languagesOf(path).length === 1;
}

/**
 * The same page in another language: "/" in German is "/de/". Keeps a query or
 * hash; a page the language doesn't have, and anything not on this site, stays
 * as it is (the English page).
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = basePath(path);
  if (locale === defaultLocale || !hasPage(base, locale)) return base;
  return `/${locale}${base}`;
}

/** getStaticPaths of a page under src/pages/[locale]/: one route per other language that has it. */
export function localeRoutes(path: string): { params: { locale: Locale } }[] {
  return localesWith(path).map((locale) => ({ params: { locale } }));
}
