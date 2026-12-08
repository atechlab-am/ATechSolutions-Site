// One place that decides where "Book my IT assessment" goes: the Calendly link (src/data/business.ts).
// Contact and questions go to the forms. If the link is not set, fall back to the assessment page.
import { business } from '../data/business';
import { routeUrl, type Locale } from '../i18n/routes';

export function booking(locale: Locale): { href: string; external: boolean } {
  const url = business.calendly[locale].assessment;
  return url ? { href: url, external: true } : { href: routeUrl('assessment', locale), external: false };
}

/** Attributes for an external link opened in a new tab (so the visitor can come back to the site). */
export const newTab = (external: boolean) => (external ? { target: '_blank', rel: 'noopener noreferrer' } : {});
