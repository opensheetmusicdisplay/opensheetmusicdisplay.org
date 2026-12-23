/**
 * The home page's "Trusted by" row (src/components/TrustedBy.astro). Its main source is the
 * showcase: every entry with a `logo` is in the row, read at build time, so a new entry with a
 * logo appears without an edit here. This file holds only what the showcase can't give:
 *
 * - `trustedExtras`: projects in the row that have no showcase entry. Each needs a reason, in a
 *   comment beside it.
 * - `ownProjects`: the subsection "Our own projects", in this order.
 * - `showcaseIconFill`: showcase entries whose logo fills the app icon (below).
 *
 * Every tile is an app icon, a rounded square. `ground` says how a logo sits in it:
 * - `fill`: the logo is itself a square with its own ground (opaque to its corners, or an app
 *   icon whose only transparency is its own rounding) and fills the icon edge to edge;
 * - `white`: the logo sits whole on a white square (white in both themes), with a thin border and
 *   a small padding: the default, right for any logo drawn for a white ground.
 * Never crop, redraw or recolour a project's logo. Names are never translated.
 */
import type { ImageMetadata } from 'astro';
import mygroove from '../assets/clients/mygroove-icon.png';
import practicebird from '../assets/own/practicebird.png';
import sawti from '../assets/own/sawti.png';

export type Ground = 'fill' | 'white';

export interface TrustedExtra {
  name: string;
  url: string;
  logo: ImageMetadata;
  ground: Ground;
}

export const trustedExtras: TrustedExtra[] = [
  // A former client we name on /custom-development/ (its case study and logo) and a public sponsor
  // of OSMD on GitHub Sponsors. Its app icon (favicon.png of mygroove.app, scaled to 512 px) fills
  // the tile; mygroove.svg, its wordmark, stays for
  // /custom-development/.
  { name: 'MyGroove', url: 'https://mygroove.app/', logo: mygroove, ground: 'fill' },
];

/**
 * Showcase entries (by id) whose logo fills the icon: square and opaque to its corners (MuseFlow's
 * navy square, Vivifica's colour square). Every other entry's logo sits on white.
 */
export const showcaseIconFill: string[] = ['museflow', 'vivifica'];

/**
 * Our own products. A `mark` is one of the OSMD family marks (src/components/family-marks.ts),
 * drawn inline on a white square; an `icon` is an app icon, which fills the tile.
 */
export type OwnProject =
  | { name: string; url: string; mark: 'wp' | 'osme' | 'tools' }
  | { name: string; url: string; icon: ImageMetadata };

export const ownProjects: OwnProject[] = [
  { name: 'OSMD for WordPress', url: 'https://osmd-wp.com/', mark: 'wp' },
  { name: 'OSME', url: 'https://opensheetmusiceducation.org/', mark: 'osme' },
  { name: 'musicxml.tools', url: 'https://musicxml.tools/', mark: 'tools' },
  // icon-512.png of practicebird.com and sawti.app, copied into src/assets/own/.
  { name: 'PracticeBird', url: 'https://practicebird.com/', icon: practicebird },
  { name: 'Sawti', url: 'https://sawti.app/', icon: sawti },
];
