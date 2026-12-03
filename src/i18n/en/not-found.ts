/**
 * The missing-page answer (src/components/pages/NotFound.astro), in English. Each language has the
 * same file under src/i18n/<lang>/not-found.ts; with it, the language gets /<lang>/404.html, which
 * Cloudflare serves for any missing address under /<lang>/ (rules: src/i18n/README.md).
 * {email} becomes the support address as a link.
 */
export default {
  "title": "Page not found",
  "seoTitle": "Page not found",
  "description": "The page you were looking for does not exist on this site. Head back to the home page to find your way.",
  "h1": "This page isn't here.",
  "text": "We rebuilt this site, and some old addresses may not have found their new home yet. If a link brought you here, tell us where it was at {email} and we'll fix it.",
  "home": "Home",
  "docs": "Docs",
  "demos": "Demos"
};
