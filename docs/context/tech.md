# Tech and hosting
- Astro (latest stable), static output, built-in i18n routing. Tailwind CSS. Near-zero client JavaScript (budget: under 30 KB per page).
- Hosting: Cloudflare Pages, custom domain www.atechsolutions.org. The *.pages.dev hostname must 301 to the custom domain and send X-Robots-Tag: noindex.
- Forms: Cloudflare Pages Function in functions/api/; Cloudflare Turnstile; honeypot; email sent through a provider using env vars. Never commit secrets; list variables in .dev.vars.example.
- Booking: Calendly (event URLs in src/data/business.ts).
- Analytics: Cloudflare Web Analytics only (cookieless). No Google Analytics, no cookies needing consent.
- Images: Astro image pipeline, AVIF/WebP, width and height set, lazy below the fold.
- SEO: sitemap for both languages, robots.txt, JSON-LD (ProfessionalService, FAQPage, BreadcrumbList, Service/Offer), Open Graph per language.
- Old URLs 301 to new pages via public/_redirects (map kept in this file once built).
- Quality bar: Lighthouse mobile 95+ performance, 100 accessibility, SEO and best practices.
