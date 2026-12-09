# Changelog

All notable changes to this project are documented below, newest first.

Versions prior to this file (1.0.0 through 2.1.0) were tagged in git history
without recorded change notes and are not reconstructed here.

## [4.18.0] - 2026-12-08

### New logo and navy/blue theme

- New SVG logo in header (light) and footer (dark); new favicons, apple-touch-icon, web manifest, theme-color #0B1F3A.
- Colour tokens: ink #0B1F3A, accent #2563EB, hover #1D4ED8, accent on dark #60A5FA.
- Old logo files removed; asset script no longer generates icons.

## [4.17.0] - 2026-12-08

### Law 25 removed as a service

- Law 25 help, rates and legal notes removed; one referral line kept on Services and the FAQ.
- Insurance questionnaire help reworded; banned-words check extended.

## [4.16.0] - 2026-12-08

### Positioning reset

- "Managed IT" / "Services TI gérés" replaces "managed IT and cybersecurity" (hero, descriptions, footer, share images). Banned words added to check:context.
- New /services and /en/services page; cyber insurance page and readiness score removed (redirect to /services).
- Free Bilan informatique, plus a paid detailed IT review with three price tiers.
- English plan names Essentiel / Pro / Complet; comparison table rebuilt; rates and Pro first-steps wording updated.
- Service area: Rosemère removed, Boisbriand has its own page.
- Hours: Monday to Friday, 8 a.m. to 5 p.m.
- Duplicate insurer pain point removed; header breakpoint moved to 1280 px (fixes the sideways scroll at 1024 px).

## [4.15.2] - 2026-12-08

### Sample report removed

- No sample report image on the Bilan TI pages.

## [4.15.1] - 2026-12-08

### Remote support wording

- FAQ says remote support is by appointment.

## [4.15.0] - 2026-12-08

### Real images

- Service-area map on About and fictitious sample report on Bilan TI, in French and English, replacing the placeholders.

## [4.14.7] - 2026-12-08

### FAQ

- Nine questions adapted from the old site's FAQ; the cyber insurance answer follows the new plans.

## [4.14.6] - 2026-12-08

### Google Business Profile

- Added to the structured data (`sameAs`).

## [4.14.5] - 2026-12-08

### NEQ placeholder removed

- `business.neq` deleted; nothing on the site showed it.

## [4.14.4] - 2026-12-08

### Certifications removed

- About page no longer has a certifications row.

## [4.14.3] - 2026-12-08

### Add-on price

- 24/7 monitoring add-on shown as quoted.

## [4.14.2] - 2026-12-08

### Bilan TI price and duration

- Price shown as "Sur soumission" / "Quoted"; duration 1 to 2 hours.

## [4.14.1] - 2026-12-08

### Assessment booking

- Thank-you card after the Bilan TI form links to the Calendly assessment event.
- Support pages: the "start a remote session" card is replaced by a booking card that uses the same Calendly link; no remote tool link on the site.

## [4.14.0] - 2026-12-08

### New plans

- Prices 65 / 95 / 125 $ per user per month; new inclusions, exclusions, summaries and who-it-fits; optional 24/7 monitoring add-on section (price PLACEHOLDER).
- Home "what the plans cover" section and the insurance coverage table updated to match.

## [4.13.1] - 2026-12-08

### Plain wording

- Plan texts no longer mention ransomware or use specialist security terms; same inclusions.

## [4.13.0] - 2026-12-08

### Plan inclusions

- Filled every plan's inclusions, exclusions, summary and "who it fits" from the tier guide; new section on /forfaits; "everything in ..., plus" line on cards.
- Cyber insurance coverage table filled; placeholder note removed.
- New `planRates` in plans.ts (100 $/h plan on-site rate, 110 $/h questionnaires, 150 $ per device, 150 $/h breach coordination).

## [4.12.0] - 2026-12-08

### Photo and insurance placeholders removed

- No portrait on home or About (text-only layouts); insurance rows removed from About and Vendors; `business.insurance` removed.

## [4.11.0] - 2026-12-08

### Loi 25 removed

- Removed /loi-25 and /en/law-25, the Loi 25 sections on sector pages, the Loi 25 FAQ item and all Loi 25 wording in meta, hero, assessment, town and footer copy.
- Checklist is now cyber insurance only (8 points). Header nav item "Loi 25" replaced by "Assurance cyber".
- Plan "Conformité" renamed "Complet" (English "Complete"), price unchanged.
- `check:context` bans "Loi 25" / "Law 25" in src.

## [4.10.1] - 2026-12-08

### QA pass

- Accessibility: Turnstile wrapper is a labelled group; hidden `h2` before the plan cards and sector cards (heading order); footer labels no longer run into their values; honeypot label is French on French pages.
- `check:context` flags a missing space before `? ! ;` in French copy and covers `src/data` French strings.
- Added docs/qa/ (report and 12 screenshots).

## [4.10.0] - 2026-12-08

### Sync with docs/context

- French copy: non-breaking space before `:` `;` `?` `!` `»` `$` and after `«` (Quebec typography). `check:context` now fails on a plain space.
- Home proof strip no longer claims "Assuré" / "Insured" until insurance is confirmed in facts.md.
- New index pages `/secteurs` and `/en/sectors` (listed in the sitemap).
- `theme-color` is read from the ink token; checklist print colours use tokens.
- tech.md and brand.md updated; duplicate redirect note removed.

## [4.9.0] - 2026-12-08

### SEO, redirects, security headers and 404

- Unique titles (under 60 characters) and meta descriptions (under 155) on every page in both languages; about 30 were shortened.
- JSON-LD: ProfessionalService on every page, BreadcrumbList on inner pages, FAQPage on the FAQ pages, a Service with an Offer per plan on the plans pages.
- Sitemap rebuilt as `src/pages/sitemap.xml.ts` with hreflang on every entry (the Astro sitemap integration was removed); robots.txt points to it; styleguide and 404 excluded.
- Open Graph and Twitter large-image cards with a branded 1200x630 image per language; favicon set, apple-touch icon and web manifest. Generated by `npm run build:assets`.
- `public/_redirects`: 301s for every old URL. `functions/_middleware.ts`: *.pages.dev redirects to www.atechsolutions.org; English 404 under /en/. `public/_headers`: HSTS, nosniff, referrer policy, frame and permissions policies, Content-Security-Policy.
- Cloudflare Web Analytics snippet (token from PUBLIC_CF_ANALYTICS_TOKEN); no Google Analytics or cookies in the build.
- French and English 404 pages.
- `check:context` now also runs `scripts/check-seo.mjs` on the built site.

## [4.8.0] - 2026-12-08

### Town pages

- Added `/region/<town>` and `/en/area/<town>` for the 7 town pages (Boisbriand and Rosemère share one): H1, opening paragraph, travel and on-site note, the five sectors, plan cards, Bilan TI form. Local detail and sector prevalence are HTML comment TODOs; travel times are estimates to confirm.
- Footer town names now link to their page. Language switch and hreflang resolve town pages.
- Plan cards extracted to `PlanGrid.astro` (shared with sector pages).
- `check:context` now checks town copy in both languages, unique openings and the "Sainte-Joseph-du-Lac" typo.
- Town slugs changed from `ti-<town>` / `it-support-<town>` to the town id.

## [4.7.1] - 2026-12-08

### Fixed

- Business hours set (7 days a week, 8 h to 20 h, emergencies 24 h) and street address hidden for good (home office). The contact page no longer shows an address line.

## [4.7.0] - 2026-12-08

### Home support page and confirmed FAQ answers

- Added `/particuliers` and `/en/home-support` from the old residential page (Anthony confirmed the page). `business.homeSupport` is now true, so the footer links to it.
- FAQ: answered response time (4 hours; on site next business day), Anthony away or sick, data location and home users.
- Support page names AnyDesk (and Action1) for remote sessions; the session link itself is still a PLACEHOLDER. Urgent line confirmed as the main number.

## [4.6.0] - 2026-12-08

### About, FAQ, contact, support, legal and vendors pages

- Added `/a-propos` and `/en/about` (photo and service area map placeholders, first-person bio from confirmed facts, experience, certifications and insurance as visible PLACEHOLDERs, how I work, Bilan TI call to action).
- Added `/faq` and `/en/faq` from `src/data/faq.ts` (12 questions, FAQPage JSON-LD for answered ones; 4 answers are visible PLACEHOLDERs).
- Added `/contact` and `/en/contact` (LeadForm, source `contact`, phone, email, hours) and `/soutien` and `/en/support` for existing clients (remote session link, urgent phone line, Calendly remote session; no sales form).
- Added `/confidentialite`, `/en/privacy`, `/conditions`, `/en/terms`: old texts carried over and translated, plus data portability, transfers outside Quebec, CAI complaint, Google Analytics removal, terms aligned with the plans. HTML comment "À faire valider par un juriste" on each.
- Added `/fournisseurs` and `/en/vendors` from the old field-service page. `/particuliers` and `/en/home-support` not built (facts.md has no yes).
- New routes `faq` and `support`; footer links to client support, and to home support only when `business.homeSupport` is true. `business.remoteSessionUrl` and `business.homeSupport` added (null). Footer hours now read the language.

## [4.5.0] - 2026-12-08

### Sector pages

- Added `SectorPage` template and five pages from `src/data/sectors.ts`: `/secteurs/{comptables,notaires-avocats,courtiers-assurance,agences-immobilieres,ingenierie-construction}` and `/en/sectors/{accountants,notaries-lawyers,insurance-brokers,real-estate-agencies,engineering-construction}`. Sector-specific copy in `src/content/{fr,en}/sectors.ts`.
- Each page: H1 with the North Shore, pain points with answers, plan cards, Loi 25 angle, client story slot (renders nothing until a real story exists), Bilan TI form.
- `LeadForm` gained a `sector` prop (preselects the sector, source `sector-<id>`); `Testimonial` gained optional `sectorId`.
- `twinUrl()` (now in `src/i18n/index.ts`) resolves sector pages, so the language switch and hreflang point to the twin.
- Visible PLACEHOLDERs: plan inclusions on the plan cards. HTML comment TODOs: professional order wording and Loi 25 statements, per page.

## [4.4.0] - 2026-12-08

### Loi 25 guide, cyber insurance guide and checklist lead magnet

- Added `/loi-25` and `/en/law-25`: who the law applies to, six obligations, what an IT provider can and cannot do, which plan covers which part, official CAI link and a clear "not legal advice" note. HTML comment TODO: verify every statement against the CAI site before launch.
- Added `/assurance-cyber` and `/en/cyber-insurance`: eight controls insurers commonly ask about, with a table of plan coverage. No insurer names, no promise of approval.
- Added `/liste-verification` and `/en/checklist`: one-page Loi 25 and cyber insurance checklist, unlocked by a short form (name, firm, email, consent) sent through the lead function with source `checklist`; prints cleanly to PDF.
- `functions/api/lead.ts`: employees optional for source `checklist`, own email title. `LeadForm` gained `variant="checklist"`.
- Home page and both guides link to the checklist (new `ChecklistCta`); removed `business.law25Checklist`.
- New `src/data/coverage.ts` and `CoverageTable`; table styles moved to `global.css`.
- Visible PLACEHOLDERs: every plan coverage cell (plan inclusions not confirmed).

## [4.3.0] - 2026-12-08

### Plans page, Bilan TI page and lead form

- Added `/forfaits` and `/en/plans`: three plan cards (Pro highlighted), comparison table that becomes stacked cards on mobile, what is not included, hourly rates, contract terms, a 4-question FAQ and the Bilan TI call to action. All numbers come from `src/data/plans.ts`.
- Added `/bilan-ti` and `/en/it-assessment`: the offer, what I check, deliverables, sample report image (placeholder) and the form.
- Added the reusable `LeadForm` component and the Cloudflare Pages Function `functions/api/lead.ts`: consent checkbox, Turnstile, honeypot, server-side validation, friendly errors in the page's language, email through Resend, thank-you state with the Calendly assessment button.
- Added `.dev.vars.example`; documented the function, env vars and local testing in `docs/context/tech.md`.
- Visible PLACEHOLDERs: plan inclusions and exclusions, Bilan TI price and duration, sample report image, Calendly URLs.

## [4.2.0] - 2026-12-08

### Home page (French and English)

- Built the home page in both languages: hero, proof strip, three pain points, five sector cards, three plan cards (Pro highlighted), Évaluer / Stabiliser / Gérer, what every plan covers, who I am, testimonials (renders nothing while empty) and the final call to action with the Loi 25 checklist download.
- Added reusable components: Hero, ProofStrip, PlanCard, SectorCard, Steps, FeatureGrid, Testimonials, CTASection, Icon. Copy lives in `src/content/{fr,en}/home.ts`.
- Added `@lucide/astro` (Lucide icons, line style), `src/i18n/format.ts` (Quebec price format), `sectorUrl()` in routes, `googleRating` and `law25Checklist` in `business.ts`, and a placeholder portrait SVG.
- `check:context` price check no longer flags template literals such as `${x}`.
- Visible PLACEHOLDERs: portrait photo, insurance, plan inclusions, Bilan TI price and duration, Loi 25 checklist file.

## [4.1.0] - 2026-12-08

### Added typed data files

- Added `src/data/plans.ts`, `sectors.ts`, `towns.ts`, `testimonials.ts` and `faq.ts`; extended `business.ts` (hours, address flag, NEQ, Calendly per language, social links, years of experience, insurance, certifications). Unconfirmed values stay `null` (PLACEHOLDER).
- Recorded the confirmed business email and 8 years of experience in `docs/context/facts.md`.
- `check:context` price check now matches plans by `id` and `pricePerUserMonth`.
- Footer reads town names from `towns.ts`.

## [4.0.0] - 2026-12-08

### Rebuild started: new Astro project replaces the static HTML site's build

- Moved the old static site (HTML pages, `styles.css`, `site.js`, `translations.js`, images, old sitemap and robots) to `old-site/`. It stays in git history and is no longer built. `.well-known/security.txt` moved to `public/`.
- Added Astro 7 (static output), Tailwind 4 and built-in i18n: French at `/`, English at `/en/`.
- Added design tokens (`src/styles/tokens.css`), self-hosted Inter 400 and 600, French and English UI strings, the route map with a twin helper for the language switch, and `src/data/business.ts`.
- Added `BaseLayout` (lang, canonical, hreflang, Open Graph, skip link), header with mobile menu, footer, and the sticky mobile bar (Appeler, Réserver).
- Added a home page shell and a noindex `/styleguide` page in both languages.
- Added `npm run check:context` (banned words, route twins, plan prices, hard-coded prices and phone) and a palette contrast check.

## 3.0.1 - 2026-10-08

### Fixed "Free IT Health Check" wording (it isn't free) and filled in remaining TODOs

- Removed "free"/"gratuit" from every health-check reference sitewide (nav CTA, hero/final CTAs,
  booking banner, trust badge, FAQ question, meta descriptions, JSON-LD descriptions, across all
  24 pages, EN and FR) — now reads "IT Health Check" / "Bilan TI". Fixed a resulting grammar glitch
  ("Book a IT Health Check" → "Book an IT Health Check").
- Filled in the 4 remaining `[TODO]` placeholders from the 3.0.0 repositioning:
  - `field-service.html` credibility section: confirmed real figure, "8 years of hands-on IT and
    field experience" (was a placeholder after the fabricated "10 years" claim was removed).
  - `index.html` homepage credibility section: removed the backup-technician/continuity-plan
    sentence entirely rather than leave a placeholder promising an arrangement that doesn't exist.
  - `industries-clinics.html`: reworded the data-handling callout to generic "sensitive patient
    information" language with no compliance framework named.
  - `index.html` sample-report callout: replaced the placeholder with a plain-language description
    of what a real monthly report covers (monitored/fixed/pending/backup status), instead of a
    link or embedded image that doesn't exist yet.

## 3.0.0 - 2026-10-08

### Full repositioning from break/fix technician to managed IT provider (MSP) for professional offices

Structural overhaul: new site architecture, new nav/footer sitewide, new primary funnel, several
new page types. Lands as a MAJOR version per this repo's versioning policy ("full redesigns,
structural overhauls").

- **Homepage rebuilt (`index.html`)** — new hero "Your IT department, without the hire," primary
  CTA is "Book a Free IT Health Check" (links to new `health-check.html`), secondary CTA is the
  phone number. Removed the Field Service card from the homepage audience-path section (demoted,
  see below). Added three new sections: "How it works" (Assess → Stabilize → Manage),
  "What's included" (monitoring & patching, verified backups, helpdesk, security basics,
  documentation, quarterly review), and a monthly-report transparency callout with a `[TODO]`
  placeholder for a real sample report. Added a hidden-by-default testimonials section (see
  `testimonials-data.js` below). Credibility section reworded to drop the fabricated "10 years of
  hands-on IT and field experience" claim — now owner-operated/accountability framing with a
  `[TODO]` placeholder for continuity/backup-technician details. Urgency banner now reads as a
  current health-check offer instead of generic insured-technician messaging.
- **Services page rebuilt (`services.html`)** — replaced the 9-card carousel with: a featured
  "Free IT Health Check" entry, a three-tier comparison table (Essentials / Managed / Complete,
  no prices, "Request a Quote" buttons only), and an "Add-on services" section covering the former
  one-off services (email & domain, email migration, computer setup, Windows 11 upgrade,
  network/Wi-Fi setup, backup setup, hourly support). Removed the now-unused carousel JS from
  `site.js` and its CSS from `styles.css`; added comparison-table CSS using existing design tokens.
- **New page `health-check.html`** — dedicated health-check request form (company name, number of
  users, current IT setup, biggest problem, preferred language). Submits through the existing
  contact-form backend (`form-handler.martins-anthony.workers.dev`) by mapping the new fields into
  a structured `message` string, since that backend's payload shape is fixed — no new backend
  endpoint was invented. Keeps the existing Calendly health-check booking link as an alternative.
- **New file `testimonials-data.js`** — empty `window.testimonials = []` data file with documented
  shape. `site.js` only renders and unhides the homepage testimonials section when this array is
  non-empty; no fabricated testimonials were added.
- **New industry pages** — `industries-clinics.html`, `industries-law-firms.html`,
  `industries-accounting.html`. Each has unique, general-knowledge copy about that industry's real
  IT concerns, no fabricated client counts or certifications, linked from the homepage footer.
- **New town pages** — `it-support-sainte-marthe-sur-le-lac.html`, `it-support-saint-eustache.html`,
  `it-support-deux-montagnes.html`, `it-support-sainte-joseph-du-lac.html`,
  `it-support-mirabel.html`, `it-support-boisbriand.html`, `it-support-rosemere.html`, one per
  canonical service-area town, each with a distinct angle (home-base framing, neighbor-proximity
  framing, etc.) rather than templated copy. `local.html`'s "town by town" section (previously only
  5 of 7 towns) is now a hub of cards linking to all 7 dedicated pages.
- **Sitewide town-list and spelling fixes** — "Rosemere" (missing accent) and the previously
  5-of-7-town gap on `local.html` are fixed everywhere, including every page's footer, meta
  description, and JSON-LD `areaServed`. Canonical 7-town list: Sainte-Marthe-sur-le-Lac,
  Sainte-Joseph-du-Lac, Deux-Montagnes, Saint-Eustache, Mirabel, Boisbriand, Rosemère.
- **Nav/footer sitewide sweep** — removed "Field Service" from the top-level nav and collapsed the
  "For Business" dropdown (now just flat "Services" / "Service Area" links, since Apps also moved
  out of it); both Field Service and Apps are now footer-only (Quick Links), demoted but not
  deleted or unlinked from the sitemap. Applied identically across all 13 pre-existing pages plus
  every new page (24 HTML files total). Added an "Industries" footer column on the homepage linking
  to the 3 new industry pages.
- **Removed fabricated experience claim** — "10 years of hands-on IT and field experience" removed
  from `field-service.html` and its translation strings, replaced with
  `[TODO: years of hands-on IT and field experience]` (no invented number).
- **Softened Law 25 compliance claim** — `privacy.html` previously stated outright "Law 25
  compliant" / "in compliance with Quebec's Law 25." Reworded to "in line with" / "designed to
  support your readiness under" in both languages — never claims outright legal compliance.
- **FAQ additions (`faq.html`)** — new "Managed IT" section with three MSP-specific questions:
  "What does managed IT include?", "Do I need a long contract?" (references the real existing
  3-month-minimum/30-day-notice policy, not a fabricated SLA), and "What happens in the free health
  check?" — no pricing in any answer.
- **SEO pass, sitewide** — added `ProfessionalService` JSON-LD to every page that previously lacked
  one (11 of 13 original pages); added `hreflang="en"`/`"fr"`/`"x-default"` alternate tags pointing
  to the same canonical URL on every page (the site serves both languages from one URL via
  client-side toggle, so true per-language URLs don't exist — this signals bilingual availability
  without overclaiming separate URLs); regenerated `sitemap.xml` with all 11 new pages, fixed stale
  lastmod dates; standardized `logo.png` alt text to "ATechSolutions logo" everywhere.
- **Removed a stray `priceRange` field** from `local.html`'s JSON-LD (pricing-adjacent signal,
  inconsistent with the no-pricing rule).

## 2.9.0 - 2026-09-10

### Repositioned the site around the on-site technician; added Field Service as a primary focus

- **New page `field-service.html`** — field-service / dispatch subcontracting page aimed at ops/dispatch coordinators (hardware vendors, ITADs, warranty companies, field service marketplaces). Built from the `about.html` layout, reuses existing components only (`.hero`, `.split-grid`, `.support-note`, `.detail-grid`). Covers coverage area (Greater Montreal + North Shore/Laurentians, based in Sainte-Marthe-sur-le-Lac), a credibility block (10 years' experience + liability insurance), capabilities (server hardware, networking, POS hardware, desktop/laptop), and on-call / scheduled dispatch availability. No pricing, no certifications. New `fieldServicePage` translation block (en/fr).
- **Nav** — added "Field Service" as a top-level nav item (first, before "For Business") across all 12 existing pages + the new page; also added to footer Quick Links. New `nav.fieldService` key (en/fr).
- **Homepage banner** — replaced the stale "Windows 10 support ends October 2025" banner with an evergreen line ("Professional, insured, on-site IT support across Greater Montreal").
- **Homepage reposition** — hero now leads with "a professional, insured technician" positioning for all three audiences (dispatch, business, home), anchored on "Greater Montreal" instead of "Deux-Montagnes area". Added a three-path section (Field Service / For Business / For Home) using `.cards-grid`, and one shared credibility section using `.support-note`. Reworded the "No long contracts" trust badge to "Flexible engagement options" (no longer contradicts the MSP 3-month minimum on services.html). Rewrote the "you're talking to Anthony" paragraph to work for all three audiences while keeping the personal-accountability angle.
- **Removed the homepage testimonials/star-rating placeholder** — the 5-stars-no-quote block was removed entirely (no fabricated quotes added). The "Leave a Google Review" link was relocated to the footer as a plain text link.
- **Services summary reorder** — IT Health Check moved first and given a "Start Here" label with a `--brand-soft` highlight (new `.service-teaser-tag.is-featured` + `.service-teaser-featured-label` rules, existing variables only).
- **Shared CTA** — homepage hero / credibility / personal-trust CTAs relabelled from "Get Help Now" / "Book a Free Call" to "Get in Touch". Added a 4th card to `booking.html`, "Field Service & Dispatch Inquiry", currently reusing the on-site-visit Calendly event (`.booking-cards` reflows to 2×2 automatically). New `bookingSection.field*` keys (en/fr).
- **Unchanged:** `services.html` (including all MSP / managed-support content and pricing), `residential.html`, `local.html`.

## 2.8.0

### Removed "small" from all business/office descriptions sitewide

- Dropped "small" and "SMB"/"PME" everywhere referring to businesses/offices, across all 12 pages, both languages — copy now just says "business"/"office"
- Renamed the "Small Business" monthly plan tier and contact form option to "Standard" (EN) / plan tier stays consistent in FR
- Covers translation source strings, HTML fallback text, page titles, meta descriptions, and JSON-LD structured data

## 2.7.0

### Turned the services list into a carousel

- services.html's 9 service cards no longer stack for scrolling — one card shows at a time with prev/next arrow navigation
- Auto-advances every 6 seconds, pauses on hover or keyboard focus, and stops auto-advancing once the user manually navigates
- Wraps around at both ends (next from the last card returns to the first, and vice versa)

## 2.6.2

### Reworded the homepage hero headline again

- "IT support small offices can actually rely on" still read as generic marketing-speak — replaced with a concrete, fact-based headline: "One technician. Fast on-site response across the Deux-Montagnes area."
- Widened the shared `.hero-copy h1` max-width (14ch → 32ch) to fit the longer headline without an awkward narrow wrap; verified it doesn't break the shorter headlines on apps/services/booking/residential pages
- Updated in both languages, plus the HTML fallback text

## 2.6.1

### Reworded the homepage hero headline

- Replaced "IT support that actually picks up the phone" (felt gimmicky/cliché) with "IT support small offices can actually rely on" — leads with reliability instead of responsiveness
- Updated in both languages, plus the HTML fallback text

## 2.6.0

### Surfaced Monthly Support Plans & RMM more prominently

- Moved Monthly Support Plans to the first service listed on services.html (was last of 9)
- Added "Monthly Plans & RMM" as the lead tag in the homepage Services teaser

## 2.5.0

### Added RMM to Monthly Support Plans

- Added a "What's included" checklist to the Monthly Support Plans service entry on services.html, leading with Remote Monitoring & Management (RMM)

## 2.4.1

### Fixed the "For Business" dropdown being unclickable

- The submenu closed before the cursor could reach it, because the gap between the toggle button and the dropdown broke the CSS hover state
- Added an invisible hover bridge over the gap so the dropdown stays open when moving the mouse down into it

## 2.4.0

### Consolidated the main navigation into a submenu

- Grouped Services, Service Area, and Apps under a new "For Business" dropdown, cutting the nav from 7 flat top-level links to 5
- Desktop: dropdown opens on hover/focus; mobile: expands inline within the existing slide-down menu on tap
- Renamed "Home Users" label to "For Home" across both languages
- Applied identically across all 12 pages (nav markup is duplicated per-page, no shared header include)

## 2.3.0

### Simplified the homepage

- Cut "Problems we solve" (duplicated the Services section), the inline Monthly Plans grid, and the "Who we help" tag grid (condensed to one sentence)
- Merged the Reviews and Personal-trust sections into one
- Shrank the full 6-card Services section to a compact teaser + "View all services" link
- Replaced the inline Booking widget (3 Calendly cards) with a single "Book a time" button linking to booking.html
- Replaced the inline FAQ (5 Q&As) with a "See all FAQs" link to faq.html
- Removed ~65 now-unused translation keys left behind by the above
- Homepage went from 11 stacked sections to 7

## 2.2.0

### Removed sitewide pricing, flattened visual style

- Replaced all displayed pricing with "Contact us for a quote" / "Contactez-nous pour une soumission"
- Reduced corner radius scale, removed hover-lift animations and glow shadows
- Removed floating background gradient blobs
- Unified typography to a single typeface (Manrope), replaced gold accent with the blue brand palette
