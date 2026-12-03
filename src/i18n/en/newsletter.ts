/**
 * The newsletter's confirmed page (/newsletter/confirmed/ and its versions,
 * src/components/pages/NewsletterConfirmed.astro), in English: where the confirm link in
 * Tarvent's double opt-in mail lands. Tarvent redirects to the English page; the language
 * Worker sends each visitor to theirs. Each language gets the same file under
 * src/i18n/<lang>/newsletter.ts (rules: src/i18n/README.md). The newsletter brings new OSMD
 * releases and new projects in the showcase: claim nothing more.
 */
export default {
  "title": "You're subscribed",
  "description": "Your subscription to the OSMD newsletter is confirmed: an email when there's a new OSMD release or a new project in the showcase.",
  "h1": "You're subscribed",
  "text": "Thanks for confirming. We'll email you when there's a new OSMD release or a new project in the showcase. Every newsletter has a link to unsubscribe.",
  "back": "Back to the home page"
};
