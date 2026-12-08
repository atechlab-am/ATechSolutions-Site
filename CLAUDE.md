# ATechSolutions website

Bilingual (French first) marketing site for ATechSolutions, a one-person managed IT services (MSP) company owned by Anthony Martins in Sainte-Marthe-sur-le-Lac, Quebec. Domain: www.atechsolutions.org. Hosting: Cloudflare Pages.

## Always
- Positioning rule (2026-12-08): Anthony is a systems administrator, not a security firm. Describe what he does (setup, maintenance, monitoring, patching, checked backups, written recommendations). Never promise results. Never use "cybersecurity" / "cybersécurité", "garanti", "conforme à la Loi 25" or "expert en cybersécurité". check:context fails on them.
- No legal responsibility rule (2026-12-08): Law 25 is not a service. No Law 25 help, records, hourly work or compliance claims anywhere (plans, comparison table, services, assessment, FAQ, pain points). Only allowed: the one referral line (Services "Je vous dirige vers" column and the FAQ) and Anthony's own privacy policy and privacy officer notice. Insurance questionnaires: "I explain the technical questions; you answer and sign." check:context bans Law 25 / Loi 25, conforme, compliant, registre Loi 25 outside those places.
- Read every file imported below before you start a task.
- The files in docs/context/ are the source of truth for positioning, plans, language, brand and tech. If code and these files disagree, stop and ask me which is right. Never silently pick one.
- When your change alters anything these files describe (a price, a page, a colour, a rule, a dependency, a decision), update the matching file in the same commit and add one line to docs/context/decisions.md (date, what changed, why).
- Prices, phone, email, hours and plan contents live only in src/data/. Never hard-code them in pages or components.
- Every page exists in French and English. Write French first. A task is not done until both languages are done.
- Never invent testimonials, clients, numbers, certifications, awards or legal claims. Use a visible PLACEHOLDER marker and list it in your final summary.
- Before you finish any task, run npm run build and npm run check:context, and fix what fails.
- End every task with a short summary: what changed, which context files you updated, and every PLACEHOLDER or TODO left with file and line.
- Small commits with clear messages. Work on the current branch; never push to main. (The GitHub workflow .github/workflows/ci.yml may merge a pull request labelled `automerge` into main after the checks pass; that is the owner's setup, not Claude's.)

## Commands
- npm run dev / npm run build / npm run preview
- npm run check:context (banned words, FR/EN page parity, price consistency, hard-coded prices/phone, palette contrast)
- /sync-context (Claude command: compare the site with docs/context and fix drift)

## Context files
@docs/context/business.md
@docs/context/plans.md
@docs/context/bilingual.md
@docs/context/brand.md
@docs/context/tech.md
@docs/context/facts.md
@docs/context/decisions.md
