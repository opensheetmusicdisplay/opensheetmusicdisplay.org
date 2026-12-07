/**
 * What /feed/ and the language feeds (/<lang>/feed/, src/pages/[locale]/feed/index.xml.ts) share:
 * absolute addresses and a post's featured image.
 */
import { statSync } from 'node:fs';
import { join } from 'node:path';
import type { Post } from '../blog/_posts';
import { site } from '../../site.config';
import { esc } from './_xml';

/** An absolute address: a feed is read away from the site, a relative address goes nowhere. */
export const abs = (href: string, base: string = site.url) => new URL(href, base).href;

const MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
};

/**
 * The featured image: its `<img>` for the top of the item, and the enclosure. `alt` describes the
 * picture in the feed's language: the English post's `imageAlt` unless a translation gives its own.
 */
export function featured(p: Post, alt: string | undefined = p.data.imageAlt) {
  const path = p.data.image;
  if (!path) return { img: '', enclosure: '' };
  const file = join(process.cwd(), 'public', decodeURIComponent(path));
  let length: number;
  try {
    length = statSync(file).size;
  } catch {
    throw new Error(`feed: ${p.id}: the featured image ${path} is not in public/`);
  }
  const type = MIME[path.split('.').pop()!.toLowerCase()];
  if (!type) throw new Error(`feed: ${p.id}: no media type for ${path}`);
  const src = abs(path);
  return {
    img: `<img src="${esc(src)}" alt="${esc(alt ?? '')}" class="webfeedsFeaturedVisual wp-post-image" style="display: block; margin-bottom: 10px; clear: both; max-width: 100%;" />`,
    enclosure: `<enclosure url="${esc(src)}" length="${length}" type="${type}" />`,
  };
}
