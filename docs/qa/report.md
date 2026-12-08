# QA report, 2026-12-08 (re-run after the Loi 25 removal, version 4.11.0) (version 4.11.0)

Build: `npm run build` (56 pages) and `npm run check:context` pass. No target was lowered.

## 1. /sync-context
Mismatches found and how Anthony ruled:
- Plain spaces before `: ; ? ! » $` (and missing spaces before `?`) in French copy: context right, site fixed (about 50 lines plus `src/data/faq.ts`, `business.hours`, shared components). `check:context` now fails on a plain or missing space.
- Home proof strip said "Assuré" / "Insured" with no confirmed insurance: context right, item removed until `business.insurance` is set.
- Hex outside tokens (`theme-color`, print colours): site fixed (read from `--ink`, `var(--white)`).
- `/secteurs` and `/en/sectors` index routes had no page: pages built and added to the sitemap.
- tech.md had a duplicate redirect line: removed.

## 2. Lighthouse (mobile, static build served locally, Lighthouse 13)
| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| / | 100 | 100 | 100 | 100 |
| /forfaits | 100 | 100 | 100 | 100 |
| /bilan-ti | 100 | 100 | 100 | 100 |
| /assurance-cyber | 100 | 100 | 100 | 100 |
| /secteurs/comptables | 100 | 100 | 100 | 100 |
| /region/saint-eustache | 100 | 100 | 100 | 100 |
| /en/ | 100 | 100 | 100 | 100 |
| /en/plans | 100 | 100 | 100 | 100 |
| /en/it-assessment | 100 | 100 | 100 | 100 |
| /en/cyber-insurance | 100 | 100 | 100 | 100 |
| /en/sectors/accountants | 100 | 100 | 100 | 100 |
| /en/area/saint-eustache | 100 | 100 | 100 | 100 |

Before fixes: accessibility 97 on Bilan TI, sector and town pages (Turnstile `aria-label` on a `div`, now a labelled group), 99 on plans (`h3` straight after the `h1`, now a hidden `h2`). LCP 0.9 s, TBT 0 ms, CLS 0 on all pages.

## 3. axe (WCAG 2.0 to 2.2 A/AA plus best practices), all 56 built pages at 375 px and 1280 px
Final: 0 violations. Fixed on the way: Turnstile `aria-prohibited-attr`, heading order on `/forfaits`, `/en/plans`, `/secteurs`, `/en/sectors`.

## 4. Links, language switch, redirects
- 1,976 internal links across 56 pages (56 unique targets): all return 200.
- Language switch on all 56 pages points to the page's own twin (same URL as its hreflang alternate), never the home page.
- `public/_redirects`: 45 rules, all 301, every internal target is a built page, no loops, no redirect shadowing a built page. External target (`/apps`) not fetched.

## 5. JSON-LD
`structured-data-testing-tool` (with its Google preset) on `/` (ProfessionalService), `/forfaits` (ProfessionalService, BreadcrumbList, Service), `/faq` (ProfessionalService, BreadcrumbList, FAQPage), plus `/en/plans`: 0 failures, 0 warnings.

## 6. French review
- No English words found in visible text, nav, buttons, labels, alt text, aria-labels or meta of French pages, apart from the items below.
- Kept on purpose: the language link reads "English" with `lang="en"` and the label "Switch to English" (language-tagged); the visible marker "PLACEHOLDER" (required by CLAUDE.md). Say if you want a French label for the switch.
- Honeypot field label "Website" is now "Site Web" on French pages (hidden from users).
- Typography: non-breaking space before `: ; ? !` and `$` and inside « », "75 $", "8 h à 20 h": 0 exceptions on built French pages. Footer labels were running into their values ("Téléphone :514"): fixed.

## 7. Lead form (wrangler pages dev, Turnstile test secret, Resend call pointed at a local mock; no real email sent)
- Success: 200 `{ok:true}`, one email built with the expected subject.
- Missing consent: 400, field error in the page language (FR and EN checked in the browser UI).
- Invalid email: 400, field error in the page language.
- Honeypot filled: fake success, no email sent.
- Wrong origin: 403.
- Not tested: a real Resend delivery (no API key); Calendly button after success is a PLACEHOLDER (URL null).

## 8. Screenshots
docs/qa/: home, plans and bilan-ti, French and English, at 375 px and 1280 px (12 files). No horizontal overflow.

## 9. PLACEHOLDER and TODO still in the site (file:line)
- `src/content/en/towns.ts:3: // and each page carries an HTML comment TODO: local detail. Each 'opening' must be unique (check:context).`
- `src/content/en/insurance.ts:57: placeholderNote: 'What each plan includes is not confirmed yet: cells marked PLACEHOLDER will be filled from the plan guide.',`
- `src/content/en/vendors.ts:3: // and "fully insured" (insurance is a PLACEHOLDER in facts.md until Anthony confirms type and amount).`
- `src/content/fr/legal.ts:4: // Every item flagged TODO below is a decision Anthony has to confirm; see decisions.md.`
- `src/content/fr/towns.ts:3: // the opening paragraphs use only public geography, and each page carries an HTML comment TODO: local detail.`
- `src/content/fr/insurance.ts:57: placeholderNote: 'Les inclusions de chaque forfait ne sont pas confirmées : les cases marquées PLACEHOLDER seront remplies avec le guid`
- `src/content/fr/home-support.ts:2: // Carried over from old-site/residential.html. Left out: the old wider service area wording (banned), opening hours (facts.md Hours is `
- `src/content/fr/vendors.ts:3: // and "fully insured" (insurance is a PLACEHOLDER in facts.md until Anthony confirms type and amount).`
- `src/data/towns.ts:16: /** One local detail from Anthony (a client type, a street...). null = none given yet: the page carries an HTML comment TODO. */`
- `src/data/coverage.ts:2: // null = PLACEHOLDER: plan inclusions are not confirmed yet (docs/context/plans.md, "Inclusions per plan").`
- `src/data/business.ts:2: // A value of null means "not confirmed yet": the UI must show a visible PLACEHOLDER marker.`
- `src/data/business.ts:18: address: null as string | null, // PLACEHOLDER: only used if showAddress is true`
- `src/data/business.ts:19: neq: null as string | null, // PLACEHOLDER: facts.md "NEQ"`
- `src/data/business.ts:21: insurance: null as Localized | null, // PLACEHOLDER: type and amount, facts.md "Insurance"`
- `src/data/business.ts:22: certifications: null as Localized<string[]> | null, // PLACEHOLDER: facts.md "Certifications"`
- `src/data/business.ts:23: // Calendly event URLs per language. PLACEHOLDER until Anthony gives the FR and EN links.`
- `src/data/business.ts:28: // PLACEHOLDER: facts.md "Remote session link" (support page). Not in facts.md yet: ask Anthony which tool and URL.`
- `src/data/business.ts:30: // PLACEHOLDER: facts.md "Keep a home-support page?" (true builds /particuliers and /en/home-support, null/false does not).`
- `src/data/business.ts:32: // PLACEHOLDER: facts.md "Google Business Profile URL" and "LinkedIn"`
- `src/data/plans.ts:2: // null = PLACEHOLDER (copy from Anthony's tier guide); the UI shows a visible PLACEHOLDER marker.`
- `src/data/plans.ts:27: shortInclusions: null, // PLACEHOLDER`
- `src/data/plans.ts:28: fullInclusions: null, // PLACEHOLDER`
- `src/data/plans.ts:29: notIncluded: null, // PLACEHOLDER`
- `src/data/plans.ts:36: shortInclusions: null, // PLACEHOLDER`
- `src/data/plans.ts:37: fullInclusions: null, // PLACEHOLDER`
- `src/data/plans.ts:38: notIncluded: null, // PLACEHOLDER`
- `src/data/plans.ts:45: shortInclusions: null, // PLACEHOLDER`
- `src/data/plans.ts:46: fullInclusions: null, // PLACEHOLDER`
- `src/data/plans.ts:47: notIncluded: null, // PLACEHOLDER`
- `src/data/plans.ts:63: /** Bilan TI (assessment). Price and duration are PLACEHOLDERs. */`
- `src/data/plans.ts:65: price: null as number | null, // PLACEHOLDER`
- `src/data/plans.ts:66: durationHours: null as number | null, // PLACEHOLDER`
- `src/data/faq.ts:2: // answer: null = PLACEHOLDER (Anthony has to answer); the page shows a visible marker and leaves the item out of FAQPage JSON-LD.`
- `src/lib/schema.ts:2: // A null (PLACEHOLDER) value is left out, never invented.`
- `src/components/PlansView.astro:29: // Comparison rows: the union of every plan's full inclusions (a plan with null inclusions is a PLACEHOLDER).`
- `src/components/SupportView.astro:18: <!-- TODO: remote session link and Calendly remote session URL are PLACEHOLDERs (business.remoteSessionUrl, business.calendly). Urgen`
- `src/components/LegalView.astro:32: TODO (Anthony, to confirm before launch; carried over from the May 2026 texts unless noted):`
- `src/components/LegalView.astro:37: - Sole proprietorship wording and NEQ (facts.md NEQ is a PLACEHOLDER, so no NEQ is shown).`
- `src/components/TownPage.astro:36: {page.localDetail ? <p class="mt-4 max-w-2xl">{page.localDetail[locale]}</p> : <Fragment set:html={'<!-- TODO: local detail (a client ty`
- `src/components/TownPage.astro:46: <Fragment set:html={'<!-- TODO: travel times are Claude estimates from Sainte-Marthe-sur-le-Lac (2026-12-08): confirm with Anthony. Also`
- `src/components/TownPage.astro:54: <Fragment set:html={'<!-- TODO: say which of the five sectors are most common in ' + nameOfPage(pageId) + ' once Anthony confirms; no pr`
- `src/components/ProofStrip.astro:7: /** Visible PLACEHOLDER marker text when the fact is not confirmed yet. */`
- `src/components/CoverageTable.astro:2: // Table: one row per item, one column per plan. Coverage comes from src/data/coverage.ts (null = visible PLACEHOLDER).`

Source-of-truth facts still PLACEHOLDER in docs/context/facts.md: NEQ, certifications, insurance, Calendly URLs, Google Business and LinkedIn URLs, remote session link, plan inclusions, Bilan TI price and duration.

## Not done / limits
- Lighthouse ran against a plain static server, not Cloudflare Pages: `_headers`, `_redirects` and the middleware were checked by reading, not by Lighthouse. Re-run once on the `*.pages.dev` preview.
- Print layout of the checklist sheet not checked in a browser (noted in tech.md).
- Contrast of placeholder images and real photos not checked (none yet).

## Note
Loi 25 content was removed after the first QA run (see decisions.md); the Lighthouse rows for the guide now cover /assurance-cyber and /en/cyber-insurance. Third plan renamed Complet / Complete (to confirm).
