import postFrame from '../../i18n/en/blog-post';

/**
 * The words of the blog's index and its feed, in one place: plain labels, English only, like the
 * index and the feed. The frame of a post's page (the breadcrumb, the dates) is in
 * src/i18n/en/blog-post.ts, which a translated post has in its language.
 */
export const blogStrings = {
  /** The page title and the heading of /blog/; the same word as the posts' breadcrumb. */
  blog: postFrame.blog,
  /** The <title> of /blog/: "Blog" alone is too short for search results. */
  seoTitle: 'OSMD blog: releases and news',
  /** The heading of the list below the newest posts. */
  older: 'Older posts',
  /** The meta description of /blog/ (WordPress had its own; this one says what is there). */
  indexDescription: 'News and release notes from the OpenSheetMusicDisplay project, newest first.',
  /** The feed's name, shown by feed readers; as WordPress calls it today. */
  feedTitle: 'Open Sheet Music Display',
  /** The feed's description, as WordPress has it today. */
  feedDescription: 'Build your Sheet Music Apps in Minutes.',
} as const;
