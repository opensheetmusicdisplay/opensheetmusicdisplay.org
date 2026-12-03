import { createTranslator } from '@phonicscore/astro-kit/lib/i18n.js';
import { locales, localeInfo, localizePath, type Locale } from './locales';
import { localized } from './messages';
import en from './en/ui';

/** The frame's strings per language (src/i18n/<lang>/ui.ts); a missing key falls back to English. */
export const ui = Object.fromEntries(locales.map((l) => [l, localized(en, 'ui', l)])) as Record<Locale, typeof en>;

export type UIKey = keyof typeof en;

export const translator: (locale: Locale) => (key: UIKey) => string = createTranslator<UIKey>(ui, 'en');

/** "{company}" and friends: unknown names stay as they are. */
export function fill(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

/** A string split around one variable, for markup between the halves: ["... by ", " in Vienna."]. */
export function around(template: string, name: string): [string, string] {
  const [before, after = ''] = template.split(`{${name}}`);
  return [before, after];
}

export const ogLocale = Object.fromEntries(locales.map((l) => [l, localeInfo[l].og])) as Record<Locale, string>;
export const homeHref = Object.fromEntries(locales.map((l) => [l, localizePath('/', l)])) as Record<Locale, string>;

/**
 * A link to one of the site's pages, in the given language where the language
 * has the page, else to the English page (src/i18n/locales.ts, src/i18n/pages.mjs).
 */
export const href = (locale: Locale, path: string) => localizePath(path, locale);
