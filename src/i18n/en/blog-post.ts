/**
 * The frame of a blog post's page (/blog/<slug>/ and /<lang>/blog/<slug>/,
 * src/components/pages/BlogPost.astro), in English: the blog's name in the breadcrumb and the lines
 * with the dates. The post's own words are its Markdown file, src/content/blog/<slug>.md; a post is
 * translated on request, one by one, as src/content/blog/<lang>/<slug>.md, and a language with a
 * translated post has this file under src/i18n/<lang>/blog-post.ts (rules: src/i18n/README.md).
 * The blog's index and /feed/ stay English; a translation is in its language's feed, /<lang>/feed/. {date} becomes the date, written as the language
 * writes dates.
 */
export default {
  "blog": "Blog",
  "published": "Published {date}",
  "updated": "Updated {date}"
};
