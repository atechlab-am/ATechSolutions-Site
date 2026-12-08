// Service towns (docs/context/business.md) and the town pages they map to.
// One page per town (7 towns, 7 pages). Rosemère is not in the service area (2026-12-08).
// Town names are the same in both languages. Pages live under /region/<slug> (fr) and /en/area/<slug> (en).
// Page copy: src/content/{fr,en}/towns.ts, keyed by TownPage id.

import type { Localized } from './business';

export interface TownPage {
  id: string;
  slug: Localized;
  /**
   * Road travel time from Sainte-Marthe-sur-le-Lac, in minutes.
   * ESTIMATE by Claude (2026-12-08), authorised by Anthony ("the furthest is 30 mins"): to confirm.
   */
  travel: { min: number; max: number };
  /** One local detail from Anthony (a client type, a street...). null = none given yet: the page carries an HTML comment TODO. */
  localDetail: Localized | null;
}

export interface Town {
  id: string;
  name: string;
  /** Id of the TownPage this town is served by. */
  pageId: string;
}

export const townPages: readonly TownPage[] = [
  { id: 'sainte-marthe-sur-le-lac', slug: { fr: 'sainte-marthe-sur-le-lac', en: 'sainte-marthe-sur-le-lac' }, travel: { min: 0, max: 5 }, localDetail: null },
  { id: 'saint-eustache', slug: { fr: 'saint-eustache', en: 'saint-eustache' }, travel: { min: 10, max: 15 }, localDetail: null },
  { id: 'deux-montagnes', slug: { fr: 'deux-montagnes', en: 'deux-montagnes' }, travel: { min: 5, max: 10 }, localDetail: null },
  { id: 'saint-joseph-du-lac', slug: { fr: 'saint-joseph-du-lac', en: 'saint-joseph-du-lac' }, travel: { min: 10, max: 15 }, localDetail: null },
  { id: 'mirabel', slug: { fr: 'mirabel', en: 'mirabel' }, travel: { min: 20, max: 30 }, localDetail: null },
  { id: 'boisbriand', slug: { fr: 'boisbriand', en: 'boisbriand' }, travel: { min: 15, max: 20 }, localDetail: null },
  { id: 'laval', slug: { fr: 'laval', en: 'laval' }, travel: { min: 25, max: 30 }, localDetail: null },
];

export const towns: readonly Town[] = [
  { id: 'saint-eustache', name: 'Saint-Eustache', pageId: 'saint-eustache' },
  { id: 'deux-montagnes', name: 'Deux-Montagnes', pageId: 'deux-montagnes' },
  { id: 'sainte-marthe-sur-le-lac', name: 'Sainte-Marthe-sur-le-Lac', pageId: 'sainte-marthe-sur-le-lac' },
  { id: 'saint-joseph-du-lac', name: 'Saint-Joseph-du-Lac', pageId: 'saint-joseph-du-lac' },
  { id: 'mirabel', name: 'Mirabel', pageId: 'mirabel' },
  { id: 'boisbriand', name: 'Boisbriand', pageId: 'boisbriand' },
  { id: 'laval', name: 'Laval', pageId: 'laval' },
];

export const townNames: readonly string[] = towns.map((t) => t.name);
