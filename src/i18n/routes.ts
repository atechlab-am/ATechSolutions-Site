// Route map: every page has a French route and an English twin.
// French slugs on French pages, English slugs on English pages (docs/context/bilingual.md).
// Keep paths without a trailing slash, except the two home pages.

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export const routes = {
  home: { fr: '/', en: '/en/' },
  plans: { fr: '/forfaits', en: '/en/plans' },
  services: { fr: '/services', en: '/en/services' },
  checklist: { fr: '/liste-verification', en: '/en/checklist' },
  sectors: { fr: '/secteurs', en: '/en/sectors' },
  faq: { fr: '/faq', en: '/en/faq' },
  about: { fr: '/a-propos', en: '/en/about' },
  contact: { fr: '/contact', en: '/en/contact' },
  support: { fr: '/soutien', en: '/en/support' },
  assessment: { fr: '/bilan-ti', en: '/en/it-assessment' },
  homeSupport: { fr: '/particuliers', en: '/en/home-support' },
  vendors: { fr: '/fournisseurs', en: '/en/vendors' },
  privacy: { fr: '/confidentialite', en: '/en/privacy' },
  terms: { fr: '/conditions', en: '/en/terms' },
  styleguide: { fr: '/styleguide', en: '/en/styleguide' },
  notFound: { fr: '/404', en: '/en/404' },
} as const;

export type RouteKey = keyof typeof routes;

/** Remove a trailing slash, except for the two home pages. */
export function normalizePath(pathname: string): string {
  // The build can report file-style paths (/forfaits.html, /en/index.html).
  pathname = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (pathname === '/' || pathname === '/en' || pathname === '/en/') {
    return pathname === '/' ? '/' : '/en/';
  }
  return pathname.replace(/\/+$/, '');
}

export function routeUrl(key: RouteKey, locale: Locale): string {
  return routes[key][locale];
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

export function routeKeyFromPath(pathname: string): RouteKey | undefined {
  const path = normalizePath(pathname);
  return (Object.keys(routes) as RouteKey[]).find((key) => routes[key].fr === path || routes[key].en === path);
}

/** URL of the same page in another language, for the language switch and hreflang. Never the home page by default. */
export function twinUrl(pathname: string, target: Locale): string | undefined {
  const key = routeKeyFromPath(pathname);
  return key ? routes[key][target] : undefined;
}

/** Sector page URL (pages arrive later; the link may 404 until then). */
export function sectorUrl(slug: string, locale: Locale): string {
  return `${locale === 'fr' ? routes.sectors.fr : routes.sectors.en}/${slug}`;
}

/** Town page URL: /region/<slug> in French, /en/area/<slug> in English. */
export const townBase = { fr: '/region', en: '/en/area' } as const;
export function townUrl(slug: string, locale: Locale): string {
  return `${townBase[locale]}/${slug}`;
}
