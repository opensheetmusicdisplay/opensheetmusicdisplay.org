import { defineCollection } from 'astro:content';
import { z } from 'astro:schema';
import { glob } from 'astro/loaders';
import { locales, defaultLocale } from './i18n/locales';

/** The folders of the translations: src/content/<collection>/<lang>/ for every language but English. */
const translations = `{${locales.filter((l) => l !== defaultLocale).join(',')}}/*.md`;
/** Every translation says which version of its English file it was made from (npm run i18n:stamp). */
const sourceHash = z.string().regex(/^[0-9a-f]{12}$/, 'run npm run i18n:stamp -- <this file>');

const pages = defineCollection({
  loader: glob({ pattern: 'en/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    /** SEO <title> when the visible title is too short to rank (aim for 30-60 chars). */
    seoTitle: z.string().optional(),
    description: z.string(),
    locale: z.enum(['en', 'de']),
    /** URL path with trailing slash, e.g. "/docs/". */
    permalink: z.string(),
    /** Shared id linking the EN and DE versions of a page. */
    translationKey: z.string(),
  }),
});

/**
 * "Built with OSMD": one Markdown file per project, added by pull request
 * (see CONTRIBUTING.md). Files starting with "_" (the template) are skipped.
 * The schema is the review checklist the build enforces; the rest is ours.
 */
const showcase = defineCollection({
  loader: glob({ pattern: '[!_]*.md', base: './src/content/showcase' }),
  schema: ({ image }) =>
    z.object({
      name: z.string().max(60),
      url: z.string().url(),
      /** One sentence: what it does and for whom. Shown on the card. */
      tagline: z.string().min(20).max(140),
      /**
       * A screenshot where OSMD's sheet music is visible, at least 1000 px wide.
       * The width is checked when the entry's page builds (showcase/[slug].astro):
       * during content sync image() is only a placeholder string, so a refine here
       * can't see it. Submissions need one; an entry we add ourselves for a verified
       * project whose sheet music is behind a login may have none. `image` and
       * `imageAlt` come as a pair: both or neither (the refine below).
       */
      image: image().optional(),
      imageAlt: z.string().min(10).optional(),
      /**
       * The picture on the entry's card (/showcase/, the home page), shown whole, 96 px high, on a
       * white plate: SVG, or PNG at least 192 px high. Without one the card shows the greyed-out OSMD
       * mark in its place, also when there is a screenshot; the screenshot is shown on the entry's own
       * page only.
       */
      logo: image().optional(),
      categories: z
        .array(z.enum(['learning', 'practice', 'publishing', 'composition', 'research', 'accessibility', 'tools']))
        .min(1)
        .max(3),
      /** What the project uses OSMD for; "playback" etc. are sponsor features. */
      uses: z
        .array(
          z.enum(['rendering', 'cursor', 'coloring', 'transposition', 'braille', 'headless', 'playback', 'jianpu', 'native', 'annotations'])
        )
        .min(1),
      platforms: z.array(z.enum(['web', 'ios', 'android', 'desktop', 'node'])).min(1),
      openSource: z.boolean(),
      repo: z.string().url().optional(),
      maker: z.object({
        name: z.string(),
        url: z.string().url().optional(),
        /** ISO 3166-1 alpha-2, e.g. "AT". */
        country: z.string().length(2).optional(),
      }),
      /** GitHub handle of whoever opened the pull request. */
      submittedBy: z.string().optional(),
      added: z.coerce.date(),
      /** The last time a maintainer (or the link check) found it online. */
      lastChecked: z.coerce.date(),
      /** Maintainers only: shown first and on the home page. */
      featured: z.boolean().default(false),
      /** Maintainers only: the maker sponsors OSMD. */
      sponsor: z.boolean().default(false),
      quote: z.object({ text: z.string(), by: z.string() }).optional(),
    })
    .superRefine((d, ctx) => {
      if ((d.image === undefined) !== (d.imageAlt === undefined)) {
        ctx.addIssue({
          code: 'custom',
          path: [d.image === undefined ? 'image' : 'imageAlt'],
          message: 'image and imageAlt go together: give the screenshot and its description, or leave both out.',
        });
      }
    }),
});

/**
 * The blog, exported from WordPress by scripts/wp-export/export.mjs: one Markdown file per post,
 * named by its slug, so the file name is the address (/blog/<slug>/). `guid` is the post's
 * WordPress guid, which /feed/ keeps (the Zapier zaps recognize items by it). A file whose front
 * matter says `handEdited: true` is never overwritten by the export script.
 * A post written here (src/content/blog/_release-post-template.md) has no `wpId`, and its `guid`
 * is its own address, set once and never changed. Translations of a post are in
 * src/content/blog/<lang>/ (blogTranslations below), which this pattern doesn't reach.
 */
const blog = defineCollection({
  loader: glob({ pattern: '[!_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** The <title> in search results when `title`, the headline as published, is too long for it. */
    seoTitle: z.string().optional(),
    /** First published (UTC), as WordPress's date_gmt. */
    date: z.coerce.date(),
    modified: z.coerce.date(),
    author: z.string(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    description: z.string(),
    /**
     * The featured image, a path under /media/ (a file in public/media/), shown on /blog/ and at the
     * top of the post. `imageAlt` says what it shows (the text, when it is mostly text) and is
     * required with it (the refine below).
     */
    image: z.string().startsWith('/media/').optional(),
    imageAlt: z.string().trim().min(5).optional(),
    /**
     * On wide screens the featured image sits at the side of the post's first lines. A picture
     * whose detail needs the whole column (a chart, a screenshot with small text) sets this and is
     * shown above the text instead.
     */
    imageAbove: z.boolean().default(false),
    /** Only on posts that came from WordPress. */
    wpId: z.number().optional(),
    guid: z.string(),
    handEdited: z.boolean().default(false),
    draft: z.boolean().default(false),
  }).refine((d) => d.image === undefined || d.imageAlt !== undefined, {
    path: ['imageAlt'],
    message: 'A post with an image needs imageAlt: what the picture shows, or its text when it is mostly text.',
  }),
});

/**
 * The guides under /docs/ in English (translations: docsTranslations below). A code block is never typed here: write a line
 * `<osmd-sample name="react/ScoreView.jsx"></osmd-sample>` and the page shows that file from
 * samples/ (scripts/run-samples.mjs runs every one of them in CI).
 */
const docs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    /** The guide's name in the docs navigation. */
    navTitle: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    group: z.enum(['start', 'frameworks', 'guides']),
    /** Order within the navigation. */
    order: z.number(),
  }),
});

/**
 * Translations of the pages above (src/content/pages/<lang>/<name>.md, the English file's name):
 * the words only. The address is the English `permalink` with the language in front; the legal
 * pages stay English (src/i18n/pages.mjs). Rules: src/i18n/README.md.
 */
const pagesTranslations = defineCollection({
  loader: glob({ pattern: translations, base: './src/content/pages' }),
  schema: z
    .object({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string(),
      sourceHash,
    })
    .strict(),
});

/**
 * Translations of the guides (src/content/docs/<lang>/<id>.md): the words only. `group` and `order`
 * come from the English guide. Rules: src/i18n/README.md.
 */
const docsTranslations = defineCollection({
  loader: glob({ pattern: translations, base: './src/content/docs' }),
  schema: z
    .object({
      title: z.string(),
      navTitle: z.string(),
      seoTitle: z.string().optional(),
      description: z.string(),
      sourceHash,
    })
    .strict(),
});

/**
 * Translations of showcase entries (src/content/showcase/<lang>/<slug>.md): only what is language,
 * the tagline, the screenshot's description and the text. Every other field comes from the English
 * entry, so a fact is never typed twice. `imageAlt` goes with an English `image` (checked where the
 * page builds). Rules: src/i18n/README.md.
 */
const showcaseTranslations = defineCollection({
  loader: glob({ pattern: translations, base: './src/content/showcase' }),
  schema: z
    .object({
      tagline: z.string().min(5).max(140),
      imageAlt: z.string().min(5).optional(),
      sourceHash,
    })
    .strict(),
});

/**
 * Translations of blog posts (src/content/blog/<lang>/<slug>.md, the English file's name): the
 * words only, the headline, its search title, the description, the picture's description and the
 * text. Dates, author, picture, categories and `guid` come from the English post. A post is
 * translated on request, one by one; the blog's index and the feed stay English, and a
 * translation never reaches /feed/ (it reads the `blog` collection only): it is in its language's
 * feed, /<lang>/feed/. Rules: src/i18n/README.md.
 */
const blogTranslations = defineCollection({
  loader: glob({ pattern: translations, base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string(),
      imageAlt: z.string().trim().min(5).optional(),
      sourceHash,
    })
    .strict(),
});

export const collections = { pages, showcase, docs, blog, pagesTranslations, docsTranslations, showcaseTranslations, blogTranslations };
