/**
 * The newsletter: the footer's sign-up form and its hourly cron. Both are the kit's (astro-kit
 * worker/newsletter.ts, its README "Newsletter"), with this site's languages, as on
 * opensheetmusiceducation.org, sawti.app, practicebird.com and musicxml.tools.
 *
 *   POST /api/newsletter   the form (src/components/Footer.astro): the address goes into the
 *                          Tarvent audience "OSMD" with the page's language and the visitor's IPv4
 *                          address. The audience requires double opt-in, so Tarvent mails the
 *                          confirm link; its sender, text and the page the link opens
 *                          (/newsletter/confirmed/) are set in Tarvent. JSON answers for the form's
 *                          script: {"ok":true}, also for an address that is already there, or
 *                          {"ok":false,"error":…}.
 *   newsletterCron()       the Worker's scheduled handler (worker/index.ts), once an hour: sign-ups
 *                          still unconfirmed 24 hours later get the confirm mail once more, those
 *                          still unconfirmed after 30 days are deleted. One `doi-reminder:` and one
 *                          `doi-cleanup:` line per run in Workers Logs; no line holds an address.
 *
 * Account and audience: TARVENT_ACCOUNT_ID and TARVENT_AUDIENCE_ID, plain variables that live on
 * the Worker (Settings, Variables and Secrets; on a new Worker set there or with the first deploy's
 * `--var NAME:value`), not in wrangler.jsonc, whose keep_vars keeps them on every deploy; locally
 * in .dev.vars. The key: the secret TARVENT_API_KEY, a key for this audience only. Without any of the
 * three the form answers "failed" (503), the Worker logs one error line, and the cron logs one line
 * and changes nothing. The answers carry the kit's baseline security headers.
 */
import { createNewsletter } from '@phonicscore/astro-kit/worker/newsletter.ts';
import { locales } from '../../src/i18n/locales';
import type { Route } from '../env';

const { isNewsletterPath, newsletter, newsletterCron } = createNewsletter({ locales });

export { newsletterCron };

export const newsletterRoute: Route = {
  match: (url) => isNewsletterPath(url.pathname),
  handle: (request, env) => newsletter(request, env),
};
