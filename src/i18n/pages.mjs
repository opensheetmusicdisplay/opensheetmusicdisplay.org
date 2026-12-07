/**
 * Which pages a language has, read from the files on disk. No list here is edited per language:
 * a language has a page once every file the page needs exists in that language's folders, and
 * from then on the page is built at /<lang>/<English path>, offered in the language menu, listed
 * in hreflang and the sitemap, and linked from the language's other pages.
 *
 * What a page needs (`needs` below, with <lang> for the language):
 *   - the frame's strings, src/i18n/<lang>/ui.ts, for every page;
 *   - a page built from strings: its files under src/i18n/<lang>/ (`stringsPages`);
 *   - a guide of /docs/: src/i18n/<lang>/docs.ts (the guides' frame) and
 *     src/content/docs/<lang>/<id>.md;
 *   - a page of the `pages` collection (the FAQ, the audio player page, the showcase submit page):
 *     src/content/pages/<lang>/<name>.md; the legal pages stay English (`englishOnlyPages`);
 *   - a showcase entry: src/i18n/<lang>/showcase-entry.ts (the entry page's frame) and
 *     src/content/showcase/<lang>/<slug>.md;
 *   - a blog post: src/i18n/<lang>/blog-post.ts (the post page's frame) and
 *     src/content/blog/<lang>/<slug>.md. Posts are translated on request, one by one: they are
 *     `onRequest` pages, which `missingFiles` (npm run i18n:todo) never lists, so a language is
 *     complete without them. The blog's index (/blog/) and /feed/ stay English; a translation is
 *     in its language's feed, /<lang>/feed/ (src/pages/[locale]/feed/index.xml.ts).
 *
 * `writeAvailable()` writes what exists to src/i18n/available.gen.ts (git-ignored), which
 * src/i18n/locales.ts reads: the pages, the Worker (worker/routes/contact.ts,
 * worker/routes/sponsor-signup.ts) and the tests all ask that one file. astro.config.mjs calls it
 * on every `astro dev`, `astro build` and `astro check`; wrangler.jsonc (`build.command`) before
 * every bundling of the Worker (wrangler dev and deploy, the tests' and the checks' workerd); and
 * `pretest` before `npm test`. So nothing depends on a file left by an earlier command.
 *
 * Plain JavaScript with node:fs: build time and scripts only, never in a page's browser code.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';

export const root = fileURLToPath(new URL('../../', import.meta.url));

/** The site's languages; English is the original. Kept equal to src/i18n/locales.ts (tests/i18n-translations.test.mjs). */
export const languages = ['en', 'de', 'es', 'pt', 'fr', 'it', 'pl', 'zh', 'ja', 'ko'];
export const otherLanguages = languages.filter((l) => l !== 'en');

/**
 * The pages built from strings files (src/i18n/<lang>/<file>.ts), by English path. `template` names
 * the page's component: the whole-site checks audit every second template per language in CI
 * (scripts/check-site.mjs).
 */
export const stringsPages = [
  { path: '/', files: ['home'], template: 'home' },
  { path: '/sponsor/', files: ['sponsor'], template: 'sponsor' },
  { path: '/custom-development/', files: ['custom-development'], template: 'custom-development' },
  { path: '/custom-development/sent/', files: ['custom-development'], template: 'custom-development-sent' },
  { path: '/community/', files: ['community'], template: 'community' },
  { path: '/showcase/', files: ['showcase'], template: 'showcase' },
  { path: '/newsletter/confirmed/', files: ['newsletter'], template: 'newsletter-confirmed' },
  { path: '/about/', files: ['about'], template: 'about' },
  { path: '/compare/', files: ['compare'], template: 'compare' },
  { path: '/demos/', files: ['demos'], template: 'demos' },
  { path: '/demos/sponsors-ts-demo/', files: ['demo', 'demo-sponsors'], template: 'demo' },
  { path: '/demos/jianpu-demo/', files: ['demo', 'demo-jianpu'], template: 'demo' },
  { path: '/demos/braille/', files: ['demo', 'demo-braille'], template: 'demo' },
  { path: '/github-sponsor-sign-up/', files: ['sponsor-sign-up'], template: 'sponsor-sign-up' },
  { path: '/github-sponsor-sign-up/sent/', files: ['sponsor-sign-up'], template: 'sponsor-sign-up-sent' },
  // The missing-page answer: built as /<lang>/404.html, which Cloudflare serves for any missing
  // address under /<lang>/ (wrangler.jsonc, not_found_handling). Not a link target, not in the sitemap.
  { path: '/404/', files: ['not-found'], template: 'not-found' },
];

/** Pages of src/content/pages/en/ that stay English: the legal texts. */
export const englishOnlyPages = ['imprint', 'privacy-policy', 'privacy-policy-kotlin-test-app'];

const rel = (...parts) => parts.join('/');
const mdFiles = (dir) =>
  existsSync(path.join(root, dir))
    ? readdirSync(path.join(root, dir), { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.endsWith('.md') && !e.name.startsWith('_'))
        .map((e) => e.name.replace(/\.md$/, ''))
        .sort()
    : [];

/**
 * The front matter of a Markdown file, parsed as Astro parses content (the `yaml` package with the
 * options of @astrojs/internal-helpers/yaml: core schema, merge keys, timestamps), so folded and
 * multi-line values, quotes and comments read exactly as the build reads them. `body` is the text
 * after the closing `---` line; `raw` the front matter's source.
 */
export function frontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { data: {}, body: text, raw: '' };
  const doc = parseDocument(m[1], { customTags: ['timestamp'], merge: true, schema: 'core' });
  if (doc.errors.length) throw new Error(`front matter: ${doc.errors[0].message}`);
  const parsed = doc.toJS();
  const data = parsed && typeof parsed === 'object' ? parsed : {};
  return { data, body: text.slice(m[0].length), raw: m[1] };
}

/**
 * Every page a language can have: { path, template, needs, onRequest? } with `needs` the files
 * (relative to the repository, <lang> for the language) that make the page in a language other than
 * English. `onRequest` marks a page that a language has only when someone translates it on purpose
 * (the blog posts): it is built like any other once its files are there, but `missingFiles` leaves it
 * out. The blog posts come last, so the templates before them keep their places in the CI checks'
 * order (scripts/check-site.mjs).
 */
export function translatablePages() {
  const ui = 'src/i18n/<lang>/ui.ts';
  const pages = stringsPages.map((p) => ({
    path: p.path,
    template: p.template,
    needs: [ui, ...p.files.map((f) => `src/i18n/<lang>/${f}.ts`)],
  }));
  for (const id of mdFiles('src/content/docs')) {
    pages.push({
      path: id === 'getting-started' ? '/docs/' : `/docs/${id}/`,
      template: 'docs',
      needs: [ui, 'src/i18n/<lang>/docs.ts', rel('src/content/docs/<lang>', `${id}.md`)],
    });
  }
  for (const name of mdFiles('src/content/pages/en')) {
    if (englishOnlyPages.includes(name)) continue;
    const { data } = frontMatter(readFileSync(path.join(root, 'src/content/pages/en', `${name}.md`), 'utf8'));
    pages.push({ path: data.permalink, template: 'page', needs: [ui, rel('src/content/pages/<lang>', `${name}.md`)] });
  }
  for (const slug of mdFiles('src/content/showcase')) {
    pages.push({
      path: `/showcase/${slug}/`,
      template: 'showcase-entry',
      needs: [ui, 'src/i18n/<lang>/showcase-entry.ts', rel('src/content/showcase/<lang>', `${slug}.md`)],
    });
  }
  for (const slug of mdFiles('src/content/blog')) {
    // A draft is built in no language (src/pages/blog/_posts.ts).
    if (frontMatter(readFileSync(path.join(root, 'src/content/blog', `${slug}.md`), 'utf8')).data.draft === true) continue;
    pages.push({
      path: `/blog/${slug}/`,
      template: 'blog-post',
      needs: [ui, 'src/i18n/<lang>/blog-post.ts', rel('src/content/blog/<lang>', `${slug}.md`)],
      onRequest: true,
    });
  }
  return pages;
}

/** For each translatable English path: the other languages that have every file it needs, in the site's order. */
export function availability(pages = translatablePages()) {
  return Object.fromEntries(
    pages.map((p) => [p.path, otherLanguages.filter((l) => p.needs.every((f) => existsSync(path.join(root, f.replaceAll('<lang>', l)))))])
  );
}

/** The files `lang` still lacks for a complete language, each once, in page order. Pages translated on request (the blog posts) aren't asked for. */
export function missingFiles(lang, pages = translatablePages()) {
  const out = [];
  for (const p of pages.filter((p) => !p.onRequest)) for (const f of p.needs) {
    const file = f.replaceAll('<lang>', lang);
    if (!out.includes(file) && !existsSync(path.join(root, file))) out.push(file);
  }
  return out;
}

export const GENERATED = 'src/i18n/available.gen.ts';

/** Writes src/i18n/available.gen.ts when what is on disk changed it. Returns the availability. */
export function writeAvailable() {
  const available = availability();
  const text =
    '// Generated by src/i18n/pages.mjs (writeAvailable) from the files on disk, on every astro dev, build\n' +
    '// and check, and before every bundling of the Worker. Do not edit and do not commit.\n' +
    `export const available: Record<string, readonly string[]> = ${JSON.stringify(available, null, 2)};\n`;
  const file = path.join(root, GENERATED);
  if (!existsSync(file) || readFileSync(file, 'utf8') !== text) writeFileSync(file, text);
  return available;
}
