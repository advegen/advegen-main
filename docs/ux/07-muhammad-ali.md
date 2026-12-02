# UX Spec — Muhammad Ali (`/muhammad-ali/`)

**Page index:** 07 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** give the founder a standalone portfolio that stands on its own in search and in a shared link, while staying visibly part of Advegen.
**Metric:** LinkedIn outbound ≥ 12%; "Work with Advegen" ≥ 6%; direct traffic and branded search for "Muhammad Ali".

## 2. Mental model
**Before:** "Who actually does the work at this studio?"
**After:** "This is the founder, this is what he does, and here is proof he can show — inside a real studio brand."

## 3. Wireframe (text)
1. Person hero — label "Portfolio · Founder", H1 "Muhammad Ali", lede, two actions (Work with Advegen, LinkedIn), monogram tile
2. Focus — "What I work on" + four focus items
3. Pullquote — a line attributed to Muhammad Ali
4. Selected work — two project cards + link to `/work`
5. CTA band

## 4. Hierarchy
**First:** the name and role, because this page is often reached by name. **One action:** contact the studio. LinkedIn is the secondary.

## 5. Responsive
Hero is two columns above 860px (text + monogram) and stacks with the monogram below the actions on mobile — the name must be the first thing visible. Focus items stack. Project cards go one column under 700px.

## 6. States
Project cards depend on `collections.projects | limit(2)`. If the collection is empty, the grid renders empty; the focus and CTA sections still carry the page. No personal photo exists in the dataset, so the monogram is the intentional stand-in.

## 7. Motion
None beyond global view transitions. The monogram does not animate.

## 8. Copy constraints
- First person here, third person elsewhere — this is a personal page inside a studio site.
- No invented credentials, awards, follower counts or client names.
- "Selected work" must only list work that can be shown publicly.
- The pullquote must be a real attributed line, not a paraphrase dressed as a quote.

## 9. A11y acceptance
One H1 (the name). Monogram is `aria-hidden` decorative. Focus items are H3 under one H2. Project cards are single links with a heading inside. LinkedIn link has discernible text. Contrast AA on mist pullquote.

## 10. Risks
- Personal portfolio pages compete with the company for branded search; mitigated by clear `Person` + `ProfilePage` schema and cross-links.
- Without a portrait, the monogram may read as unfinished; it is a deliberate typographic mark, documented in ADR-0006.
- Risk of drifting into vanity content — capped by the four focus areas and two project cards.
