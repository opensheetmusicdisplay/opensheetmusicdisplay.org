/**
 * What the Worker gets from Cloudflare, in one place: worker/index.ts and every module in
 * worker/routes/ import it from here. A route that needs a new binding, variable or secret adds
 * it here (and to wrangler.jsonc, or to the README's list of secrets).
 */
import type { AnalyticsEnv } from '@phonicscore/astro-kit/worker/analytics.ts';
import type { ContactEnv } from '@phonicscore/astro-kit/worker/contact.ts';
import type { NewsletterEnv } from '@phonicscore/astro-kit/worker/newsletter.ts';

// NewsletterEnv (the kit's, worker/routes/newsletter.ts): TARVENT_API_KEY, a secret, the Tarvent key
// for the "OSMD" audience only; TARVENT_ACCOUNT_ID and TARVENT_AUDIENCE_ID, plain variables that
// live on the Worker (Settings, Variables and Secrets), not in wrangler.jsonc, which keeps them on
// every deploy (keep_vars); locally in .dev.vars; NEWSLETTER_LIMIT, Cloudflare's rate-limit
// binding, sign-ups per visitor address and minute; DOI_REMINDER_DRY_RUN, "1" in .dev.vars only:
// the cron logs and changes nothing.
// AnalyticsEnv (the kit's Usermaven proxy, worker/routes/um.ts): ANALYTICS_LIMIT, Cloudflare's
// rate-limit binding, event requests under /um/ per visitor address and minute.
export interface Env extends ContactEnv, NewsletterEnv, AnalyticsEnv {
  /** The build (dist/). */
  ASSETS: { fetch: (request: Request) => Promise<Response> };

  // Both forms' mail (worker/mail.ts). POSTMARK_SERVER_TOKEN: secret, the Postmark server's token;
  // both forms refuse every post (503) without it. POSTMARK_MESSAGE_STREAM: plain variable,
  // optional; Postmark's transactional stream "outbound" when unset.
  POSTMARK_SERVER_TOKEN?: string;
  POSTMARK_MESSAGE_STREAM?: string;

  // The AI accompaniment demo (worker/routes/ai-accompaniment.ts). AI_DEMO: plain variable in
  // wrangler.jsonc, the switch: the demo is there only when it is exactly "on"; otherwise every
  // address under /demos/ai-accompaniment/ answers the site's 404, whatever else is set.
  // Secrets: the login (the route refuses everything without both) and one API key per AI service.
  AI_DEMO?: string;
  AI_DEMO_USER?: string;
  AI_DEMO_PASSWORD?: string;
  RUNWARE_API_KEY?: string;
  MUREKA_API_KEY?: string;
  KIE_API_KEY?: string;
  // Its limits, plain variables in wrangler.jsonc (numbers as text; the route has low defaults).
  AI_DEMO_VISITOR_PER_DAY?: string;
  AI_DEMO_TOTAL_PER_DAY?: string;
  AI_DEMO_LOGIN_FAILURES_PER_HOUR?: string;
  AI_DEMO_MAX_UPLOAD_BYTES?: string;
  AI_DEMO_PROVIDER_TIMEOUT_MS?: string;

  // Usermaven through /um/ (worker/routes/um.ts, the kit's proxy). USERMAVEN_KEY: the workspace
  // key, a plain variable in wrangler.jsonc (public, it is in every page); until it is set, /um/
  // answers 503 and nothing goes anywhere. Its rate limit, ANALYTICS_LIMIT, is in AnalyticsEnv.
  USERMAVEN_KEY?: string;

  // The sponsor screencast (worker/routes/sponsor-video.ts). SPONSOR_VIDEO: plain variable in
  // wrangler.jsonc, the switch: on only when exactly "on". Secrets: each OAuth app's client id and
  // secret (production on opensheetmusicdisplay.org, preview on the workers.dev address), the
  // cookie's signing key, the video's player address, and an optional list of GitHub user ids that
  // always pass. SPONSOR_VIDEO_LIMIT: Cloudflare's rate-limit binding, sign-in requests per visitor
  // address and minute. Without any of them (but the list) the gate stays closed.
  SPONSOR_VIDEO?: string;
  GITHUB_OAUTH_CLIENT_ID?: string;
  GITHUB_OAUTH_CLIENT_SECRET?: string;
  GITHUB_OAUTH_PREVIEW_CLIENT_ID?: string;
  GITHUB_OAUTH_PREVIEW_CLIENT_SECRET?: string;
  SPONSOR_VIDEO_COOKIE_KEY?: string;
  SPONSOR_VIDEO_EMBED_URL?: string;
  SPONSOR_VIDEO_ALLOW?: string;
  SPONSOR_VIDEO_LIMIT?: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
}

/**
 * What the site answers when no route takes a request: the language redirect, else the build.
 * worker/index.ts hands it to every route as `next`; a route that wants to step aside (a switch that
 * is off) or to start from the ordinary answer calls it, with another request if it needs one.
 */
export type Next = (request?: Request) => Promise<Response>;

/** One entry of the route table in worker/index.ts: the first whose `match` says yes answers. */
export interface Route {
  match: (url: URL, request: Request) => boolean;
  handle: (request: Request, env: Env, next: Next) => Promise<Response>;
}
