// Testimonials. Empty on purpose: never invent any. Components must render nothing (no heading,
// no section) when `testimonials` is empty; use hasTestimonials() to check.

import type { Localized } from './business';

export interface Testimonial {
  quote: Localized;
  author: string;
  role: Localized;
  company?: string;
  /** Sector id (src/data/sectors.ts) for the client story slot on a sector page. */
  sectorId?: string;
}

// Example shape only (do not uncomment without a real, permitted testimonial):
// {
//   quote: { fr: '« … »', en: '"…"' },
//   author: 'Prénom N.',
//   role: { fr: 'Comptable', en: 'Accountant' },
//   company: 'Nom du cabinet',
// },
export const testimonials: readonly Testimonial[] = [];

export const hasTestimonials = (): boolean => testimonials.length > 0;
