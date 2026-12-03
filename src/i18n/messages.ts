/**
 * Every language's strings, for the pages (server side only).
 *
 * src/i18n/en/ holds the English originals; src/i18n/<lang>/ the same files
 * translated, each checked against the English one's shape with `satisfies`.
 * A file a language doesn't have yet falls back to English.
 */
import { defaultLocale, type Locale } from './locales';

const modules = import.meta.glob<Record<string, unknown>>('./*/**/*.ts', { eager: true });

/** A language's version of an English export, e.g. localized(home, 'home', 'de'). */
export function localized<T>(english: T, file: string, locale: Locale, name = 'default'): T {
  if (locale === defaultLocale) return english;
  return (modules[`./${locale}/${file}.ts`]?.[name] as T | undefined) ?? english;
}
