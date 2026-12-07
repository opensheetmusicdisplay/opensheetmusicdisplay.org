/**
 * This site's Worker. Every request that isn't a build file (wrangler.jsonc, run_worker_first)
 * goes, in this order:
 *   1. to the first entry of `routes` whose `match` says yes (one module each in worker/routes/);
 *   2. else to the visitor's language (the kit's worker/language.ts), when that applies;
 *   3. else to ASSETS, the build, which also applies public/_redirects and public/_headers.
 * A new route is one module in worker/routes/ and one line in `routes`. Files under /_astro/,
 * /vendor/, /soundfonts/, /scores/ and /og/ never reach this code.
 *
 * Routes now:
 *   POST /api/contact     the custom development form (worker/routes/contact.ts). It fails
 *                         closed: until TURNSTILE_SECRET_KEY and POSTMARK_SERVER_TOKEN are both
 *                         set, a POST gets a 503 and nothing is stored or sent.
 *   POST /api/newsletter  the footer's newsletter sign-up (worker/routes/newsletter.ts, the kit's):
 *                         the address goes to Tarvent, whose double opt-in mails the confirm link.
 *                         Without TARVENT_API_KEY it answers 503 and nothing is sent.
 *   GET /feed/           the blog's RSS feed (worker/routes/feed.ts), built to /feed/index.xml;
 *                         GET /<lang>/feed/ a language's feed of its translated posts, likewise.
 *   /um/*                 Usermaven's script and events through our domain (worker/routes/um.ts,
 *                         the kit's proxy). Without USERMAVEN_KEY it answers 503.
 *   /demos/ai-accompaniment/*  the AI accompaniment demo and its API, behind a login, with daily
 *                         limits in DB (worker/routes/ai-accompaniment.ts). Switched off unless
 *                         AI_DEMO is "on": then every address there is the site's 404. When on, it
 *                         fails closed too: without AI_DEMO_USER and AI_DEMO_PASSWORD, a 503.
 *
 *   /api/sponsor-video/*, and GET /blog/screencast-codebase-overview-typescript/  the sponsor
 *                         screencast: sign in with GitHub, a sponsor check, a signed cookie, and the
 *                         video put into the post (worker/routes/sponsor-video.ts). Switched off
 *                         unless SPONSOR_VIDEO is "on": then it steps aside and every one of these
 *                         addresses is answered as if the route didn't exist. When on, it fails
 *                         closed: 503 without its OAuth app, cookie key, video address or rate-limit
 *                         binding.
 *
 *   GET /demos/<page>/samples/*  the sample scores of the demos that run in the page, read from
 *                         their build's folder, also under /<lang>/ where the language has the
 *                         page (worker/routes/demo-samples.ts)
 *
 *   old WordPress addresses  ?p=<id>, ?page_id=<id>, ?feed=, archive queries (301), and a
 *                         plain 410 for .php files, /wp-admin/, /wp-json/ ... (worker/routes/legacy.ts)
 *
 * What it expects from Cloudflare (the type is in worker/env.ts):
 *   ASSETS                the build (dist/)
 *   DB                    D1 database with the kit's worker/schema.sql: every lead the form takes,
 *                         for 30 days (its IP address for a day)
 *   CONTACT_TO            var: who gets the leads (support@opensheetmusicdisplay.org)
 *   TURNSTILE_SECRET_KEY  secret; the form takes no lead without it
 *   POSTMARK_SERVER_TOKEN secret; the forms take no lead without it (mail: worker/mail.ts)
 *   POSTMARK_MESSAGE_STREAM  var, optional: Postmark's message stream (default "outbound")
 *   AI_DEMO_USER, AI_DEMO_PASSWORD                  secrets: the AI demo's login
 *   RUNWARE_API_KEY, MUREKA_API_KEY, KIE_API_KEY    secrets: the AI services' keys
 *   AI_DEMO_*_PER_DAY, _PER_HOUR, _MAX_UPLOAD_BYTES, _PROVIDER_TIMEOUT_MS   vars: its limits
 *   TARVENT_API_KEY       secret: the newsletter's Tarvent key, the "OSMD" audience only
 *   TARVENT_ACCOUNT_ID, TARVENT_AUDIENCE_ID   plain variables on the Worker, not in wrangler.jsonc
 *                         (kept by keep_vars): the Tarvent account and the "OSMD" audience
 *   NEWSLETTER_LIMIT      rate-limit binding: newsletter sign-ups per visitor address and minute
 *   USERMAVEN_KEY         var: the Usermaven workspace key (public), equal to PUBLIC_USERMAVEN_KEY
 *   ANALYTICS_LIMIT       rate-limit binding: /um/'s event requests per visitor address and minute
 *   SPONSOR_VIDEO         var: the sponsor screencast's switch ("on" or off)
 *   GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET                  secrets: the production OAuth app
 *   GITHUB_OAUTH_PREVIEW_CLIENT_ID, GITHUB_OAUTH_PREVIEW_CLIENT_SECRET  secrets: the workers.dev OAuth app
 *   SPONSOR_VIDEO_COOKIE_KEY, SPONSOR_VIDEO_EMBED_URL, SPONSOR_VIDEO_ALLOW  secrets: the cookie's key,
 *                         the video's player address, GitHub user ids that always pass (optional)
 *   SPONSOR_VIDEO_LIMIT   rate-limit binding: sign-in requests per visitor address and minute
 *
 * Once an hour the Cron Trigger (wrangler.jsonc `triggers`) runs `scheduled`: the newsletter's
 * cron, which sends the one confirm reminder 24 hours after a sign-up and deletes sign-ups still
 * unconfirmed after 30 days (worker/routes/newsletter.ts); the contact form's cleanup, which
 * removes the IP address from stored leads after a day and deletes the leads after 30 days (the
 * kit's contactCleanup, worker/routes/contact.ts); and the sponsor sign-up's, which removes the IP
 * address from sign-ups older than 10 minutes and deletes sign-ups after 30 days
 * (worker/routes/sponsor-signup.ts). None of them throws: each logs.
 */
import { createLanguageRedirect } from '@phonicscore/astro-kit/worker/language.ts';
import { locales, defaultLocale } from '../src/i18n/locales';
import type { Env, Route } from './env';
import { contactRoute, contactCleanup } from './routes/contact';
import { newsletterRoute, newsletterCron } from './routes/newsletter';
import { feedRoute } from './routes/feed';
import { aiAccompanimentRoute } from './routes/ai-accompaniment';
import { legacyRoute } from './routes/legacy';
import { sponsorSignupRoute, sponsorSignupCleanup } from './routes/sponsor-signup';
import { umRoute } from './routes/um';
import { demoSamplesRoute } from './routes/demo-samples';
import { sponsorVideoRoute } from './routes/sponsor-video';

/** Checked in this order; the first match answers. The AI demo before the old addresses, so every
 * spelling of its path (capitals included) asks for its login first. */
const routes: Route[] = [contactRoute, newsletterRoute, feedRoute, sponsorSignupRoute, sponsorVideoRoute, aiAccompanimentRoute, umRoute, demoSamplesRoute, legacyRoute];

const languageRedirect = createLanguageRedirect({ locales, defaultLocale });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    // Everything after the route table, for a route that steps aside or builds on the plain answer.
    const next = async (req: Request = request) => (await languageRedirect(req, env)) ?? env.ASSETS.fetch(req);
    for (const route of routes) if (route.match(url, request)) return route.handle(request, env, next);
    return next();
  },

  /**
   * The hourly Cron Trigger: the newsletter's reminder and cleanup, the contact form's cleanup and
   * the sponsor sign-up's, one log line each (doi-reminder:, doi-cleanup:, contact-cleanup:,
   * sponsor-cleanup:).
   */
  async scheduled(
    controller: { scheduledTime: number },
    env: Env,
    ctx: { waitUntil: (promise: Promise<unknown>) => void },
  ): Promise<void> {
    ctx.waitUntil(Promise.all([newsletterCron(controller.scheduledTime, env), contactCleanup(env), sponsorSignupCleanup(env)]));
  },
};
