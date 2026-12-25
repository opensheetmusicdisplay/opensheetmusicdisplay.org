/**
 * The site's custom events for Usermaven, the goals we count, sent with the kit's track().
 * Loaded by src/layouts/Layout.astro only in a production build with a key, the builds where the
 * kit's Analytics runs, and never on the missing-page answer (404); elsewhere nothing here loads.
 *
 * Every event listens to what the pages already have, so no component needs to know about
 * analytics: clicks are caught once on the document, page events read the address.
 *
 *   demo_play              the first press of Play in a live score, once per page view
 *                          { lang, score: the score's file name, or on a demo page the build's
 *                          folder, e.g. ts-gh-sponsors-demo }
 *   code_copied            a code sample's Copy button, once per sample and page view
 *                          { lang, file: the name in the sample's tab, e.g. "score.js" }
 *   sponsor_click          a link to GitHub Sponsors   { lang, place: header | main | footer }
 *   contact_sent           a form's thank-you page   { lang, form: custom-development | github-sponsor-sign-up }
 *   showcase_submit_click  a link to the showcase guide (/showcase/submit/)   { lang, from: the page's path }
 *   compare_viewed         the comparison page (/compare/)   { lang }
 *   language_switched      a link in the language menu to another language   { lang: the page's, to }
 *
 * One more goal is sent by the kit itself, not by this module:
 *   newsletter_signup_sent the footer's newsletter form, once Tarvent took the address (the kit's
 *                          NewsletterForm, src/components/Footer.astro)   { lang }
 *
 * Properties come from short fixed lists or from the site's own pages: never anything a visitor
 * typed, and nothing that tells visitors apart (kit lib/track.js).
 *
 * Usermaven sends events in batches every quarter of a second, and keeps nothing in the browser
 * (the kit's guard), so an event still queued when the visitor leaves the page is lost. The three
 * events on links that leave the page are sent at once instead (`track`'s third argument in
 * Usermaven's script, `directSend`), by navigator.sendBeacon (switched on by the kit's
 * Analytics), which the browser delivers after the page is gone.
 *
 * Usermaven's script waits for the visitor's first real input, so programs that only open a page
 * are not counted (kit README "A visit counts from the first real input"); events wait with it.
 * The thank-you pages count at once (`countAtOnce` on the Layout), and `contact_sent` with them.
 */
import { track } from '@phonicscore/astro-kit/lib/track.js';
import { localeFromPath, basePath, isLocale } from '../i18n/locales';

type Properties = Record<string, string>;

const lang = localeFromPath(location.pathname);
const page = basePath(location.pathname);

/** For events on links that leave the page: sent at once rather than with the next batch. */
function trackNow(event: string, properties: Properties) {
  const usermaven = (globalThis as { usermaven?: (...args: unknown[]) => void }).usermaven;
  if (usermaven) usermaven('track', event, properties, true);
  else track(event, properties);
}

const once = new Set<string>();
function trackOnce(key: string, event: string, properties: Properties) {
  if (once.has(key)) return;
  once.add(key);
  track(event, properties);
}

// Page events: the address says it. Only the forms' real thank-you pages count; any other
// address ending in /sent/ is the missing-page answer, which doesn't load this script.
const FORMS = ['custom-development', 'github-sponsor-sign-up'];
const sent = FORMS.find((form) => page === `/${form}/sent/`);
if (sent) track('contact_sent', { lang, form: sent });
if (page === '/compare/') track('compare_viewed', { lang });

function onLink(link: HTMLAnchorElement) {
  let url: URL;
  try {
    url = new URL(link.href, location.href);
  } catch {
    return; // a malformed href leads nowhere we count
  }

  if (url.hostname === 'github.com' && url.pathname.startsWith('/sponsors/')) {
    const place = link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'main';
    trackNow('sponsor_click', { lang, place });
    return;
  }

  const sitePath = url.origin === location.origin ? basePath(url.pathname) : null;
  if (sitePath === '/showcase/submit/' && page !== '/showcase/submit/') {
    trackNow('showcase_submit_click', { lang, from: page });
    return;
  }

  const to = link.closest('[data-language-menu]') ? link.dataset.language : undefined;
  if (to && isLocale(to) && to !== lang) trackNow('language_switched', { lang, to });
}

function onClick(event: MouseEvent) {
  // A click, Enter on a link, or a middle click (a link opened in a new tab).
  if (event.type === 'auxclick' && event.button !== 1) return;
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (link) return onLink(link);

  const copy = target.closest<HTMLElement>('[data-code-sample] [data-copy]');
  if (copy) {
    const file = copy.closest('[data-code-sample]')?.querySelector('.font-mono')?.textContent?.trim() || 'unknown';
    trackOnce(`copy:${file}`, 'code_copied', { lang, file });
    return;
  }

  // The home page's live score, or the play button of a demo build running in its page
  // (InPageDemo.astro), which counts under the build's folder name.
  const play = target.closest<HTMLButtonElement>('[data-score-demo] [data-play], .osmd-demo .playpause-button');
  if (play && !play.disabled) {
    const demo = play.closest<HTMLElement>('[data-score-demo]');
    const score = demo?.dataset.src?.split('/').pop() || play.closest<HTMLElement>('.osmd-demo')?.dataset.demo || 'unknown';
    trackOnce('play', 'demo_play', { lang, score });
  }
}

document.addEventListener('click', onClick);
document.addEventListener('auxclick', onClick);
