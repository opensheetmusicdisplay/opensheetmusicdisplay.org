import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts never reach the build. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** The post's address: its file name is its slug, trailing slash included. */
export const postPath = (post: Post) => `/blog/${post.id}/`;

/** How many posts the feed lists: WordPress's default, so the feed looks as it does today. */
export const FEED_ITEMS = 10;

/** "November 7, 2026" (the site is American English), in Vienna time as WordPress counted the day, so it doesn't move with the build machine. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Europe/Vienna' });
