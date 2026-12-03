import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { ImageMetadata } from 'astro';
import { imageMetadata } from 'astro/assets/utils';
import type { Post } from './_posts';

/**
 * The posts' featured images. The files stay in public/media/ at the addresses WordPress gave them
 * (old links redirect there, and check:urls tests them). The build reads each file's size and type
 * from there, and astro:assets makes the smaller WebP copies the pages show, under /_astro/ on this
 * site, from the copy of public/ in the build. Only the featured images are read: an import glob
 * over public/media/ would put a second copy of every file there into /_astro/.
 */
async function readImage(file: string): Promise<ImageMetadata | undefined> {
  const data = await readFile(path.join(process.cwd(), 'public', file)).catch(() => undefined);
  if (!data) return undefined;
  const { width, height, format } = await imageMetadata(data, file);
  return { src: file, width, height, format } as ImageMetadata;
}

/** An animated GIF shows as its still frame, `<name>-still.jpg` next to it (WCAG 2.2.2: nothing moves on its own). */
const stillOf = (path: string) => path.replace(/\.gif$/i, '-still.jpg');

/**
 * The name of a file without its folder, extension, `-still` and WordPress's size and edit
 * suffixes, so two copies of one picture compare equal.
 */
const stemOf = (path: string) =>
  (path.split('/').pop() ?? '')
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, '')
    .replace(/(-still)?(-scaled)?(-\d+x\d+)?(-e\d+)?$/, '');

/** The first thing in the body, when it is an image: its address (a `<figure>`, a link or a paragraph around it may come first). */
function firstBodyImage(body: string | undefined): string | undefined {
  const start = (body ?? '').trimStart();
  const m = start.match(/^(?:<figure[^>]*>\s*)?(?:\[?<a\b[^>]*>\s*|\[)?(?:<img\b[^>]*\bsrc="([^"]+)"|!\[[^\]]*\]\(([^)\s]+))/);
  return m?.[1] ?? m?.[2];
}

export interface Featured {
  src: ImageMetadata;
  /** The front matter's imageAlt: the post page's text alternative (on /blog/ the picture is decorative). */
  alt: string;
  /** Far from the cards' 1200 x 630 frame: shown whole (letterboxed) there, not cropped. */
  contain: boolean;
}

/** The post's featured image, or undefined when it has none. The schema makes imageAlt required with image. */
export async function featuredImage(post: Post): Promise<Featured | undefined> {
  const { image, imageAlt } = post.data;
  if (!image) return undefined;
  const src = (image.toLowerCase().endsWith('.gif') && (await readImage(stillOf(image)))) || (await readImage(image));
  if (!src) throw new Error(`blog: ${post.id}: the featured image ${image} is not in public/`);
  const frame = 1200 / 630;
  return { src, alt: imageAlt ?? '', contain: Math.abs(src.width / src.height / frame - 1) > 0.2 };
}

/** True when the body starts with its own copy of the featured image: the post page then leaves its top image out. */
export function bodyStartsWithImage(post: Post): boolean {
  const first = firstBodyImage(post.body);
  return Boolean(post.data.image && first && stemOf(first) === stemOf(post.data.image));
}
