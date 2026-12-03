/**
 * The GitHub Sponsors tiers as they stand on github.com/sponsors/opensheetmusicdisplay, read
 * through the GraphQL API on 2026-11-21 (sponsorsListing.tiers: six monthly tiers, none
 * one-time). Each tier includes everything in the tiers before it. GitHub is the source of
 * truth: change a tier there first, then here.
 *
 * Prices and order live here; the names and perks a visitor reads are in
 * src/i18n/<lang>/sponsor.ts under `tiers.<id>`, so they can be translated. The perks there are
 * GitHub's, corrected where GitHub's text is out of date: pedal marks and wavy lines are free in
 * public OSMD now, the screencasts were never made, and OSMD Extended is playback, audio export
 * (WAV, MP3), Jianpu, annotations (early access) and OSMD Native. Performance mode no longer
 * exists.
 */
export const tierIds = ['enthusiast', 'generous', 'developer', 'business', 'maestro', 'fund'] as const;
export type TierId = (typeof tierIds)[number];

export interface Tier {
  id: TierId;
  /** US dollars a month. */
  price: number;
  /** The tier the page puts a frame around. */
  highlight?: boolean;
}

export const tiersAsOf = '2026-11-21';

export const tiers: Tier[] = [
  { id: 'enthusiast', price: 14 },
  { id: 'generous', price: 29 },
  { id: 'developer', price: 99, highlight: true },
  { id: 'business', price: 499 },
  { id: 'maestro', price: 990 },
  { id: 'fund', price: 1990 },
];
