#!/usr/bin/env node
/**
 * Each language's missing-page answer to dist/<lang>/404.html, at the end of every `astro build`
 * (the `language-404` hook in astro.config.mjs; run by hand it does the same to dist/).
 *
 * Astro writes src/pages/[locale]/404.astro as dist/<lang>/404/index.html (only the root 404 is
 * written as a file). Cloudflare's assets serve the nearest 404.html for a missing address
 * (wrangler.jsonc, not_found_handling "404-page"), so /de/gibt-es-nicht/ gets dist/de/404.html,
 * with status 404. A language has the page once it has src/i18n/<lang>/not-found.ts
 * (src/i18n/pages.mjs); before that, the English dist/404.html answers under /<lang>/ too.
 */
import { existsSync, readdirSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, otherLanguages } from '../src/i18n/pages.mjs';

/** Moves dist/<lang>/404/index.html to dist/<lang>/404.html for every language; the number moved. */
export function moveLanguage404(dist = path.join(root, 'dist')) {
  let moved = 0;
  for (const lang of otherLanguages) {
    const folder = path.join(dist, lang, '404');
    const page = path.join(folder, 'index.html');
    if (!existsSync(page)) continue;
    renameSync(page, path.join(dist, lang, '404.html'));
    if (readdirSync(folder).length === 0) rmSync(folder, { recursive: true });
    moved++;
  }
  return moved;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`language-404: ${moveLanguage404()} missing-page answers as dist/<lang>/404.html`);
}
