# Page Doc — Work (`/work/`)

**Page index:** 03 · **Template:** `src/work.njk` · **Collection:** `src/content/projects/*.md`
**Last verified:** 2026-12-02
**Screenshot:** [desktop](../screenshots/work.png)

## 1. Purpose
Show the work that can be shown publicly, explain the case-study standard, describe the partner model, and filter enquiries by fit.

## 2. Audience & entry points
Marketing leads checking credibility; founders comparing studios; visitors from the home "what we are building" cards and from `/services`.

## 3. Content source
| Claim | Source |
|---|---|
| Public projects | `src/content/projects/*.md` (studio's own work) |
| Baseline → Decision → Result case structure | Build guide §4 + research Round 2 |
| Partner categories | Plan; names withheld by policy |
| Fit / not-fit list | Derived from D4 and the copywriting rule (no invented proof) |

No client names, logos, testimonials or metrics are published.

## 4. Structure
Intro → `#projects` cards → client-work notice → case-study contract → `#partners` → fit filter → CTA.

## 5. Components used
`.page-intro`, `.case-list`, `.case-card`, `.tags`, `.notice`, `.grid-3`, `.row-list`, `.fit-grid`, `.fit-col`.

## 6. Data contract
Project front matter: `title`, `slug`, `order`, `status`, `year`, `summary`, `tags[]`. Optional: `cover`, `metric`, `baseline`, `decision`, `result` for future client cases.

## 7. States
- With projects: cards render in `order`.
- Without projects: the loop renders nothing; notice and case-study contract remain.
- Draft future cases: excluded via `draft` flag (to be added to the collection filter when client cases exist).

## 8. Accessibility
One link per card, heading inside the link. Tag lists are plain text. The fit columns are H3 under one H2. Color is never the only signal for "not a fit" (the heading says it).

## 9. Performance
Text-only page plus tag chips; no images in v1. Shared CSS/JS only.

## 10. SEO / AEO
- Title: `Work — Public proof, in progress | Advegen`
- Anchors `#projects` and `#partners` are linked from the footer.
- Internal links to each `/work/<slug>/`, `/services/`, `/contact/`.
- No fake review/aggregateRating schema.

## 11. Open items
- Replace the notice with real case studies as they are approved.
- Partner names once both sides agree.
- Consider a filter by service once there are ≥ 6 projects.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build with three public projects |
