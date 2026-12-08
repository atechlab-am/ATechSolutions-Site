// Single source for business details. Source of truth for what is confirmed: docs/context/facts.md.
// A value of null means "not confirmed yet": the UI must show a visible PLACEHOLDER marker.
// Towns live in towns.ts; this file only keeps the flat list of names.

export type Localized<T = string> = { fr: T; en: T };

export const business = {
  name: 'ATechSolutions',
  owner: 'Anthony Martins',
  phoneDisplay: '514 826-5351',
  phoneHref: 'tel:+15148265351',
  email: 'info@atechsolutions.org' as string | null, // confirmed 2026-12-08
  // Changed 2026-12-08 (Anthony): business hours Monday to Friday, 8 a.m. to 5 p.m. After-hours emergencies by phone, billed per the plan.
  hours: { fr: 'Du lundi au vendredi, de 8 h à 17 h. Urgences hors des heures ouvrables : par téléphone, facturées selon le forfait.', en: 'Monday to Friday, 8 a.m. to 5 p.m. After-hours emergencies: by phone, billed per the plan.' } as Localized | null,
  // Structured hours for JSON-LD (openingHours). Keep in step with `hours` above.
  hoursSchema: ['Mo-Fr 08:00-17:00'] as string[],
  showAddress: false as boolean | null, // confirmed 2026-12-08: home office, address never shown
  address: null as string | null, // PLACEHOLDER: only used if showAddress is true
  yearsExperience: 8 as number | null, // confirmed 2026-12-08 (old site figure)
  // Calendly event URLs per language. PLACEHOLDER until Anthony gives the FR and EN links.
  calendly: {
    // Assessment link confirmed 2026-12-08 (one event, same link in both languages). The remote support event was turned off.
    fr: { assessment: 'https://calendly.com/amartins-atechsolutions/assessment', onSiteVisit: null },
    en: { assessment: 'https://calendly.com/amartins-atechsolutions/assessment', onSiteVisit: null },
  } as Record<'fr' | 'en', { assessment: string | null; onSiteVisit: string | null }>,
  // PLACEHOLDER: facts.md "Keep a home-support page?" (true builds /particuliers and /en/home-support, null/false does not).
  homeSupport: true as boolean | null, // confirmed by Anthony 2026-12-08
  // PLACEHOLDER: facts.md "Google Business Profile URL" and "LinkedIn"
  social: {
    googleBusiness: 'https://share.google/XnifYDMEuqGcN5rcF' as string | null, // confirmed 2026-12-08 (share link)
    linkedin: null as string | null,
  },
  // Google rating: leave null until a real rating exists. The proof strip shows it only when set.
  googleRating: null as { value: number; count: number } | null,
  // Cloudflare Web Analytics token. Prefer the build variable PUBLIC_CF_ANALYTICS_TOKEN (see .dev.vars.example); this is the fallback. null = no snippet (Pages can also inject the beacon itself).
  cfAnalyticsToken: null as string | null,
  // Lead form endpoint (2026-12-08): the existing Cloudflare Worker. null = the built-in Pages Function at /api/lead.
  formEndpoint: 'https://form-handler.martins-anthony.workers.dev' as string | null,
  tetherUrl: 'https://tether.atechsolutions.org',
} as const;
