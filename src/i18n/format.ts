/**
 * Numbers in sentences, the same way in every language: prices in US dollars and sentences with
 * a count in them. Pages and their tests use these, never their own formatting, so a tier card
 * and a sentence about the same tier print the same amount in the same form.
 */
import { localeInfo, type Locale } from './locales.ts';

/** A number as the language writes it: 2,945 / 2 945 / 2.945. */
export function formatNumber(locale: Locale, n: number): string {
  return n.toLocaleString(localeInfo[locale].numbers);
}

/**
 * How each language prints a US-dollar amount: where the symbol goes and which symbol comes from
 * Intl's currency format for the language's number locale, except German (de-AT puts the symbol
 * first, "$ 14"; German text writes the amount first, "14 $", so the place and symbol come from
 * de-DE). The digits always come from formatNumber(), so a price groups its thousands exactly as
 * the counts on the same page do. For 14 and 1990:
 *   en $14, $1,990 · de 14 $, 1 990 $ · es 14 US$, 1990 US$ · pt US$ 14, US$ 1.990
 *   fr 14 $US, 1 990 $US · it 14 USD, 1990 USD · pl 14 USD, 1990 USD
 *   zh US$14, US$1,990 · ja $14, $1,990 · ko US$14, US$1,990
 * "US$", "$US" and "USD" keep the amount from reading as pesos, reais or another dollar where
 * "$" alone could; a German, Japanese or US reader takes "$" for US dollars.
 */
const currencyLocale: Partial<Record<Locale, string>> = { de: 'de-DE' };

export function formatUsd(locale: Locale, amount: number): string {
  const parts = new Intl.NumberFormat(currencyLocale[locale] ?? localeInfo[locale].numbers, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).formatToParts(amount);
  // The amount's digits and separators, one run in every currency pattern, become the language's
  // own number; the symbol and the space around it stay as the currency pattern has them.
  const digits = new Set(['integer', 'group', 'decimal', 'fraction']);
  const first = parts.findIndex((p) => digits.has(p.type));
  const last = parts.length - 1 - [...parts].reverse().findIndex((p) => digits.has(p.type));
  return [
    ...parts.slice(0, first).map((p) => p.value),
    formatNumber(locale, amount),
    ...parts.slice(last + 1).map((p) => p.value),
  ].join('');
}

/**
 * A sentence with a number in it, in the forms its language needs. The form is picked with
 * Intl.PluralRules for the language: English needs `one` and `other`, Polish `one`, `few`,
 * `many` and `other`, Chinese, Japanese and Korean `other` only. `zero`, where given, is used
 * for exactly 0 (Brazilian Portuguese writes "0 patrocinadores", though the rules file 0 under
 * `one`). {count} in the chosen form becomes the number as the language writes it.
 */
export interface Plural {
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
  other: string;
}

/** Marks a strings-file entry as plural forms, so each language may give the forms it needs. */
export const forms = (p: Plural): Plural => p;

export function pluralForm(locale: Locale, p: Plural, count: number): keyof Plural {
  if (count === 0 && p.zero !== undefined) return 'zero';
  return new Intl.PluralRules(localeInfo[locale].numbers).select(count) as keyof Plural;
}

export function plural(locale: Locale, p: Plural, count: number): string {
  const text = p[pluralForm(locale, p, count)] ?? p.other;
  return text.replaceAll('{count}', formatNumber(locale, count));
}

/** Sentences in a row: Chinese and Japanese put none of the space other languages put after a full stop. */
export function sentences(locale: Locale, ...parts: string[]): string {
  return parts.filter(Boolean).join(locale === 'zh' || locale === 'ja' ? '' : ' ');
}
