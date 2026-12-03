/**
 * The words the blog pages need, in one place. Plain labels only; the posts themselves are
 * exported from WordPress and keep their own text. English only, like the posts.
 */
export const blogStrings = {
  /** The page title, the heading and the breadcrumb. */
  blog: 'Blog',
  /** The <title> of /blog/: "Blog" alone is too short for search results. */
  seoTitle: 'OSMD blog: releases and news',
  /** The label before a post's date. */
  published: 'Published',
  /** The label before the date a post was last changed. */
  updated: 'Updated',
  /** The heading of the list below the newest posts. */
  older: 'Older posts',
  /** The meta description of /blog/ (WordPress had its own; this one says what is there). */
  indexDescription: 'News and release notes from the OpenSheetMusicDisplay project, newest first.',
  /** The feed's name, shown by feed readers; as WordPress calls it today. */
  feedTitle: 'Open Sheet Music Display',
  /** The feed's description, as WordPress has it today. */
  feedDescription: 'Build your Sheet Music Apps in Minutes.',
} as const;
