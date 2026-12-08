// Single source for the user-size bands and the detailed IT review prices (Anthony, 2026-12-08).
// Used by the pricing table (AssessmentView via plans.ts), the assessment form (LeadForm) and the lead function (functions/api/lead.ts).
// Keep this file free of imports from the site so the Pages Function can bundle it.

export const detailedReview = {
  /** The review price is credited when the client signs a plan within this many days. */
  creditDays: 30,
  tiers: [
    { id: 'up-to-10', min: 1, maxUsers: 10, price: 495 },
    { id: '11-25', min: 11, maxUsers: 25, price: 795 },
    { id: '26-50', min: 26, maxUsers: 50, price: 1200 },
  ],
} as const;

export const bandIds: readonly string[] = detailedReview.tiers.map((t) => t.id);

/** "Up to 10 users" / "11 to 25 users" (FR: "Jusqu’à 10 utilisateurs" / "11 à 25 utilisateurs"). */
export function bandLabel(id: string, locale: 'fr' | 'en'): string {
  const t = detailedReview.tiers.find((x) => x.id === id);
  if (!t) return id;
  if (t.min === 1) return locale === 'fr' ? `Jusqu’à ${t.maxUsers} utilisateurs` : `Up to ${t.maxUsers} users`;
  return locale === 'fr' ? `${t.min} à ${t.maxUsers} utilisateurs` : `${t.min} to ${t.maxUsers} users`;
}
