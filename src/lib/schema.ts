// JSON-LD builders (schema.org). Every value comes from src/data/ or src/i18n/: nothing is hard-coded here.
// A null (PLACEHOLDER) value is left out, never invented.

import { business } from '../data/business';
import { plans } from '../data/plans';
import { townNames } from '../data/towns';
import { formatPrice } from '../i18n/format';
import { useUi, routeUrl, type Locale } from '../i18n';

const SITE = 'https://www.atechsolutions.org';
export const orgId = `${SITE}/#organization`;
export const logoUrl = `${SITE}/logo-512.png`;

/** Turns the tel: link from business.ts into the international dashed form. */
function phoneIntl(href: string): string {
  const d = href.replace(/\D/g, '');
  return `+${d.slice(0, 1)}-${d.slice(1, 4)}-${d.slice(4, 7)}-${d.slice(7)}`;
}

export function professionalService(locale: Locale) {
  const t = useUi(locale);
  const prices = plans.map((p) => p.pricePerUserMonth);
  const sameAs = [business.social.googleBusiness, business.social.linkedin].filter((u): u is string => !!u);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: business.name,
    url: `${SITE}${routeUrl('home', locale)}`,
    description: t.footer.tagline,
    telephone: phoneIntl(business.phoneHref),
    ...(business.email ? { email: business.email } : {}),
    logo: logoUrl,
    image: logoUrl,
    priceRange: `${formatPrice(Math.min(...prices), locale)} - ${formatPrice(Math.max(...prices), locale)} CAD ${t.seo.perUserMonth}`,
    openingHours: business.hoursSchema,
    // Town only: no street address is ever published (facts.md).
    address: { '@type': 'PostalAddress', addressLocality: 'Sainte-Marthe-sur-le-Lac', addressRegion: 'QC', addressCountry: 'CA' },
    areaServed: townNames.map((name) => ({ '@type': 'City', name })),
    founder: { '@type': 'Person', name: business.owner },
    knowsLanguage: ['fr-CA', 'en-CA'],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbList(locale: Locale, pageName: string, pageUrl: string) {
  const t = useUi(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.seo.breadcrumbHome, item: `${SITE}${routeUrl('home', locale)}` },
      { '@type': 'ListItem', position: 2, name: pageName, item: pageUrl },
    ],
  };
}

/** One Service with an Offer per plan, for the plans page. Prices are "from" prices per user per month. */
export function planServices(locale: Locale, plansUrl: string) {
  const t = useUi(locale);
  return plans.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${business.name} ${p.name[locale]}`,
    serviceType: t.seo.serviceType,
    provider: { '@id': orgId },
    areaServed: townNames.map((name) => ({ '@type': 'City', name })),
    offers: {
      '@type': 'Offer',
      url: plansUrl,
      price: p.pricePerUserMonth,
      priceCurrency: 'CAD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: p.pricePerUserMonth,
        priceCurrency: 'CAD',
        unitText: t.seo.perUserMonth,
      },
    },
  }));
}
