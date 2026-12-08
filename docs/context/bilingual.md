# Bilingual rules
- French is the default at /. English under /en/. Same structure in both.
- French slugs on French pages, English slugs on English pages. Route map lives in src/i18n/routes.ts (each key has an fr and an en path; twinUrl() feeds the language switch and hreflang); every page has a twin and check:context fails on a missing one. A route may be mapped before its page exists (reported as a warning).
- <html lang="fr-CA"> or "en-CA". hreflang fr-CA, en-CA, x-default (French) on every page.
- The language switch links to the equivalent page, never to the home page.
- Write French first in Quebec business French; adapt, don't translate word for word. No English left on French pages (nav, footer, buttons, labels, errors, alt text, meta).
- Quebec typography: non-breaking space before : ; ? ! and the dollar sign; "75 $"; "9 h à 20 h"; phone 514 826-5351; « guillemets » for quotes.
- Glossary (FR / EN): bilan informatique / IT assessment; forfait / plan; soumission / quote; courriel / email; soutien / support; sauvegarde / backup; authentification multifacteur (MFA) / multi-factor authentication (MFA); renseignements personnels / personal information; responsable de la protection des renseignements personnels / privacy officer.
- All UI strings in src/i18n/fr.ts and src/i18n/en.ts. Page copy in content files per language.
