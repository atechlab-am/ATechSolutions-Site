# Old site inventory (pre-rebuild, branch rebuild-2027 at commit d31a41c)

Snapshot of the current static HTML site, taken 2026-12-08 before the Astro rebuild. Nothing on the old site was changed.

## Architecture
- Plain static HTML at the repo root, no build step, no package.json.
- One file per page, flat URLs without `.html` (canonical `https://www.atechsolutions.org/<name>`).
- Bilingual by client-side swap, not by URL: `translations.js` (~200 KB, `en` and `fr` objects) fills `data-i18n` / `data-i18n-text` attributes at runtime. English text is the HTML default. Each page has a single URL, and its `<link rel="alternate" hreflang>` tags (`en`, `fr`, `x-default`) all point to that same URL. There is no `/en/` path. Search engines therefore see English only.
- `<html lang="en">` on all 24 pages.
- Hosting config files: none in repo (no `_redirects`, no `_headers`, no `functions/`, no `wrangler.toml`).

## Pages (24)
| File | URL | H1 (English default) | Rebuild note |
|---|---|---|---|
| index.html | / | Your IT department, without the hire. | Home. Title says "Greater Montreal" (banned). |
| services.html | /services | Managed IT Plans | Becomes /forfaits |
| health-check.html | /health-check | Book an IT Health Check | Has form. Becomes bilan TI |
| local.html | /local | Support informatique local pour les entreprises de Saint-Eustache et Deux-Montagnes | H1 already French. JSON-LD LocalBusiness |
| industries-clinics.html | /industries-clinics | Managed IT for Clinics | Banned sector, remove and redirect |
| industries-law-firms.html | /industries-law-firms | Managed IT for Law Firms | Maps to notaires et avocats |
| industries-accounting.html | /industries-accounting | Managed IT for Accounting Firms | Maps to comptables |
| it-support-sainte-marthe-sur-le-lac.html | /it-support-sainte-marthe-sur-le-lac | IT Support in Sainte-Marthe-sur-le-Lac | City page |
| it-support-saint-eustache.html | /it-support-saint-eustache | IT Support in Saint-Eustache | City page |
| it-support-deux-montagnes.html | /it-support-deux-montagnes | IT Support in Deux-Montagnes | City page |
| it-support-sainte-joseph-du-lac.html | /it-support-sainte-joseph-du-lac | IT Support in Sainte-Joseph-du-Lac | City page. Slug says "sainte", correct is "saint" |
| it-support-mirabel.html | /it-support-mirabel | IT Support in Mirabel | City page |
| it-support-boisbriand.html | /it-support-boisbriand | IT Support in Boisbriand | City page |
| it-support-rosemere.html | /it-support-rosemere | IT Support in Rosemère | City page |
| about.html | /about | A professional IT provider for businesses that depend on stable infrastructure | |
| faq.html | /faq | Answers business owners usually need before starting | |
| contact.html | /contact | Get in Touch | Has form + 3 Calendly cards |
| booking.html | /booking | Book a Time | 4 Calendly cards |
| thanks.html | /thanks | Thanks. Your request has been submitted. | Form success page. Should be noindex (no robots meta found), yet listed in sitemap |
| field-service.html | /field-service | An insured, on-site technician you can dispatch with confidence | Becomes /fournisseurs |
| residential.html | /residential | Tech problems at home? We come to you. | Becomes /particuliers (decision pending in facts.md) |
| apps.html | /apps | Apps by ATechSolutions | Tether app, external links |
| privacy.html | /privacy | How we handle your personal information | Legal |
| terms.html | /terms | Terms governing ATechSolutions IT services | Legal |

Not present: any Loi 25 page, sectors for insurance brokers, real estate, engineering/construction, Laval page, 404 page.

Sitemap: `sitemap.xml` lists all 24 URLs, including /thanks. `robots.txt`: `Allow: /` plus sitemap pointer.

## Assets
| File | Type | Size | Use |
|---|---|---|---|
| logo.png | PNG 1536x1024 | 37 KB | Header logo on all 24 pages |
| thumbnail.png | PNG 1024x1024 | 157 KB | Favicon and social thumbnail on all pages |
| images/hero.png | PNG 1536x1024 | unused: not referenced in any HTML or CSS | Orphan |
| images/technician.png | PNG 1536x1024 | unused: not referenced in any HTML or CSS | Orphan |
| styles.css | CSS | 48 KB | Single stylesheet. Imports Google Fonts Manrope |
| site.js | JS | 6 KB | Mobile menu, dropdowns, language toggle, banner dismiss (localStorage `bannerDismissed`) |
| translations.js | JS | 200 KB | EN/FR strings |
| testimonials-data.js | JS | 0.4 KB | `window.testimonials = []`, empty, section stays hidden |
| .well-known/security.txt | text | | Contact info@atechsolutions.org, expires 2030-05-11 |
| .gitattributes, .gitignore | | | `.gitignore` ignores `.claude/` and macOS files |
| CHANGELOG.md | | | Site changelog |

## Form endpoints
| Page | Form id | Endpoint | Method | Protection | On success |
|---|---|---|---|---|---|
| contact.html | contact-form | `https://form-handler.martins-anthony.workers.dev` (Cloudflare Worker, JSON POST) | fetch POST | Cloudflare Turnstile, sitekey `0x4AAAAAADMHd3IVo_GGivCA`. No honeypot seen | redirect to /thanks |
| health-check.html | health-check-form | same Worker | fetch POST | same Turnstile widget | redirect to /thanks |

Contact payload fields: name, email, phone, clientType, service, message, turnstileToken. Error text hard-codes "(514) 826-5351" as fallback. The Worker source is not in this repo.

## Redirects
- None configured. No `_redirects` file.
- Client-side only: `window.location.href = '/thanks'` after each form success.
- Old URLs to map in the rebuild (all 24 above, plus extensionless vs `.html` forms) need `public/_redirects` 301s. Clinics page needs a deliberate target.

## Third-party scripts and services
| Service | Where | Detail |
|---|---|---|
| Google Analytics 4 (gtag.js) | all 24 pages | `https://www.googletagmanager.com/gtag/js?id=G-94YGNYY9HZ`. Conflicts with tech.md (Cloudflare Web Analytics only, no GA). Privacy page text mentions analytics, must be rewritten |
| Google Fonts | styles.css line 1 `@import` | Manrope 400 to 800. Conflicts with brand.md (Inter, self-hosted) |
| Cloudflare Turnstile | contact.html, health-check.html | `https://challenges.cloudflare.com/turnstile/v0/api.js` |
| Cloudflare Worker | contact.html, health-check.html | form-handler endpoint above |
| Calendly | contact, booking, health-check | Links only, no embed script. URLs: `.../amartins-atechsolutions/it-health-check` (4 uses), `.../on-site-visit` (4), `.../remote-support-session` (3). English only, no FR variants |
| Google review link | index.html | `https://g.page/r/CRNsgEz_AP9QEBM/review` |
| Tether app | apps.html | `https://tether.atechsolutions.org`, docs `https://tether.atechsolutions.org/tether-docs/`, repo `https://github.com/atechlab-am/tether` |

No cookie banner. No other trackers found. localStorage is used for the announcement banner only.

## Contact details found in markup (candidates for src/data/)
- Phone: `tel:+15148265351` (125 occurrences)
- Emails: info@atechsolutions.org (50), amartins@atechsolutions.org (1), support@atechsolutions.org (1). facts.md business email is still PLACEHOLDER. Ask which one to keep.

## Structured data
- JSON-LD on all 24 pages: `ProfessionalService` (23), `LocalBusiness` (1, local.html), `PostalAddress` on 24. A postal address is published in JSON-LD, but facts.md says whether to show the address is PLACEHOLDER. Needs a decision.
- No FAQPage, BreadcrumbList or Service/Offer markup.

## Conflicts between old site and context files (for later /sync-context)
1. Banned terms (clinic, dentist, Greater Montreal, medical, health) appear in most pages, including the home title and `industries-clinics.html`.
2. Language: client-side swap, one URL, hreflang all to same URL. Context requires `/` French and `/en/` English with twins.
3. Analytics: GA4 present. Context says Cloudflare Web Analytics only.
4. Font: Manrope via Google Fonts. Context says Inter, self-hosted.
5. Form handler is a standalone Worker. Context says Pages Function in `functions/api/`.
6. Default language is English. Context says French first.
7. Home H1 already matches the promise "Your IT department, without the hire."
8. Testimonials array is empty (compliant with no-fabrication rule).
