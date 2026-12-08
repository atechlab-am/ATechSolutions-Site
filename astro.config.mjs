import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.atechsolutions.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
  // Old cyber insurance URLs (page removed 2026-12-08). Same map in public/_redirects for Cloudflare Pages (keep both in step).
  redirects: {
    '/assurance-cyber': { status: 301, destination: '/services' },
    '/cyber-insurance': { status: 301, destination: '/en/services' },
    '/en/cyber-insurance': { status: 301, destination: '/en/services' },
    '/en/assurance-cyber': { status: 301, destination: '/en/services' },
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // The sitemap is src/pages/sitemap.xml.ts (hreflang needs the route map, which the sitemap integration cannot read).
  // assetsInlineLimit 0 keeps every script in its own file, so the Content-Security-Policy in public/_headers needs no 'unsafe-inline' for scripts.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
