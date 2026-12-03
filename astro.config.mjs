// @ts-check
import { defineConfig } from 'astro/config';
import phonicscore from '@phonicscore/astro-kit';
import { ogImages } from './scripts/og-images.mjs';
import { fileURLToPath } from 'node:url';
import { writeAvailable } from './src/i18n/pages.mjs';
import { moveLanguage404 } from './scripts/language-404.mjs';

// Which pages each language has, from the translation files on disk (src/i18n/pages.mjs): written
// to src/i18n/available.gen.ts before anything reads it, on every astro dev, build and check.
writeAvailable();

// Integrations, Tailwind and the content transforms all come from the kit —
// add new ones there, not here, so every site receives them.
// English at the root, the other languages under /de/, /es/ ... with the English
// slugs, as on musicxml.tools (src/i18n/locales.ts lists them; src/i18n/pages.mjs says which pages
// each language has).
export default defineConfig({
  site: 'https://opensheetmusicdisplay.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Code in Markdown: GitHub's dark theme in its high-contrast cut, so comments
  // stay readable (the default github-dark gray is 3.7:1 on its ground).
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast' } },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'es', 'pt', 'fr', 'it', 'pl', 'zh', 'ja', 'ko'],
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  integrations: [
    phonicscore({
      llms: {
        title: 'OpenSheetMusicDisplay (OSMD)',
        summary:
          'OpenSheetMusicDisplay (OSMD) is the open-source (BSD-3) TypeScript library that renders MusicXML as sheet music in the browser and headless in Node.js, drawing with a patched VexFlow 1.2.93. Maintained by PhonicScore in Vienna since 2016; sponsors get OSMD Extended (an audio player, Jianpu and native mobile libraries), and the team builds custom features for companies. Code and guides: https://opensheetmusicdisplay.org/docs/. For coding assistants: https://opensheetmusicdisplay.org/docs/ai-assistants/ and the AGENTS.md snippet at https://opensheetmusicdisplay.org/agents-snippet.md.',
      },
      // Out of the sitemap and llms.txt: the forms' thank-you pages (/<form>/sent/ in any
      // language), the newsletter's confirmed page (in any language), the missing-page answer of
      // each language (/<lang>/404.html), the AI accompaniment demo
      // (behind a login), and everything under /wp-content/ (the three hosted demo builds are plain
      // files there, the demos' full-screen pages and the scripts the demo pages run, not pages of
      // this site).
      sitemapExclude: (page) => {
        const path = new URL(page).pathname;
        return (
          /\/sent\/$/.test(path) ||
          /^(\/[a-z]{2})?\/newsletter\/confirmed\/$/.test(path) ||
          /^\/[a-z]{2}\/404(\.html|\/)?$/.test(path) ||
          /^(\/[a-z]{2})?\/demos\/ai-accompaniment\//.test(path) ||
          path.startsWith('/wp-content/')
        );
      },
      // /llms.txt is written by the same integration after its link check has listed the build's
      // files, so the check would call the AI assistants guide's link to it a 404.
      seo: { validateInternalLinks: { skip: (/** @type {string} */ href) => href === '/llms.txt' } },
      // Share cards in the site's look (scripts/og-images.mjs); Chinese, Japanese and Korean ones
      // are drawn again after the build with fonts that have their letters (scripts/share-cards.mjs).
      ogImages,
    }),
    // Each language's missing-page answer as dist/<lang>/404.html, where Cloudflare looks for it
    // (scripts/language-404.mjs): part of every build, `astro build` alone included.
    {
      name: 'language-404',
      hooks: {
        'astro:build:done': ({ dir, logger }) => {
          logger.info(`${moveLanguage404(fileURLToPath(dir))} missing-page answers as dist/<lang>/404.html`);
        },
      },
    },
  ],
});
