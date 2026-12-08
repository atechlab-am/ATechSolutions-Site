// Sitemap for both languages. Every URL lists its twin through xhtml:link (hreflang fr-CA, en-CA, x-default = French).
// Excluded: the styleguide and the 404 pages (also noindex).
import { routes, townUrl, sectorUrl, type Locale } from '../i18n/routes';
import { sectors } from '../data/sectors';
import { townPages } from '../data/towns';

const SITE = 'https://www.atechsolutions.org';
const EXCLUDED = new Set(['styleguide', 'notFound']);

interface Entry { fr: string; en: string }

export function GET() {
  const entries: Entry[] = [
    ...Object.entries(routes).filter(([key]) => !EXCLUDED.has(key)).map(([, twin]) => ({ fr: twin.fr, en: twin.en })),
    ...sectors.map((s) => ({ fr: sectorUrl(s.slug.fr, 'fr'), en: sectorUrl(s.slug.en, 'en') })),
    ...townPages.map((p) => ({ fr: townUrl(p.slug.fr, 'fr'), en: townUrl(p.slug.en, 'en') })),
  ];
  const abs = (p: string) => `${SITE}${p}`;
  const urls = (['fr', 'en'] as Locale[]).flatMap((loc) =>
    entries.map((e) => {
      const links = [
        `<xhtml:link rel="alternate" hreflang="fr-CA" href="${abs(e.fr)}"/>`,
        `<xhtml:link rel="alternate" hreflang="en-CA" href="${abs(e.en)}"/>`,
        `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(e.fr)}"/>`,
      ].join('');
      return `<url><loc>${abs(e[loc])}</loc>${links}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
