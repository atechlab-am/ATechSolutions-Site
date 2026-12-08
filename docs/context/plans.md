# Plans and pricing
Source of truth for numbers: src/data/plans.ts. This file explains the rules; check:context verifies the prices below match that file.
- Plan names are the same in English: Essentiel, Pro, Complet (decided 2026-12-08).
- Essentiel: 65 CAD per user per month
- Pro (recommended, highlighted): 95 CAD per user per month
- Complet: 125 CAD per user per month
- Display as "à partir de" / "from" prices.
- Contract: 3-month minimum, then 30 days' written notice.
- Work outside plans: 125 CAD/h on site, 110 CAD/h remote.
- Inclusions per plan: confirmed 2026-12-08 from Anthony's second tier guide (prices 65 / 95 / 125), in src/data/plans.ts (each plan has a summary, who it fits, 6 card items, the full cumulative list used by the comparison table, and what is not included). Loi 25 is not a service (see business.md).
- Rates inside the plan texts (`planRates` in plans.ts): extra on-site hours for a client on a plan 100 CAD/h; help with insurance questionnaires on Essentiel and Pro 110 CAD/h (included on Complet); server and firewall management 150 CAD per device per month. Work outside any plan stays 125 CAD/h on site, 110 CAD/h remote.
- Optional add-on: 24/7 security monitoring resold from an established provider (the guide names Huntress as an example). Priced by quote (confirmed 2026-12-08): shown as "Sur soumission" / "Quoted" on /forfaits (`addOn.price` in plans.ts is null).
- The insurance coverage table was removed with the /assurance-cyber page (2026-12-08).
- Bilan informatique (assessment), 2026-12-08: FREE, 1 to 2 hours on site, short written summary with recommendations. No score, no compliance verdict (`assessment` in plans.ts). Paid detailed IT review (`detailedReview`): 495 CAD up to 10 users, 795 for 11 to 25, 1200 for 26 to 50, credited if the client signs a plan within 30 days.
- Comparison table (`comparison` in plans.ts): annual review in all plans (Pro twice a year, Complet quarterly); Complet on-site visits same day, up to 8 h a month per 10 users, and a quarterly security best-practice review. Rates: no plan 125 on site / 110 remote; plan client on site and overage 100/h; projects and explaining the technical questions of an insurer's questionnaire 110/h (`planRates.projectHour`).
