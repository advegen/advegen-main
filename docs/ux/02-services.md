# UX Spec — Services (`/services/`)

**Page index:** 02 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** make the offer legible in 30 seconds and credible in 3 minutes.
**Metric:** 60% reach the first pillar; ≥ 8% click a CTA; time on page ≥ 90 s.

## 2. Mental model
**Before:** "Do they do SEO, or branding, or both?"
**After:** "Three core offers, two supporting layers, one strategy — and a process I can hold them to."

## 3. Wireframe (text)
1. Intro — label, H1, one-line offer summary
2. At a glance — five service cards + Strategy card (six slots)
3. Pillars ×5 — sticky heading left, body right: problem / what we do / deliverables / outcome
4. Strategy band (mist) — the cross-cutting layer
5. Process — four steps
6. Engagement models — three rows
7. Tools — strategy / growth / architecture
8. CTA band
9. Footer

## 4. Hierarchy
**First:** the three core offers. **One action:** start a conversation. Anchors allow deep links from the home page and search results.

## 5. Responsive
- Pillar: stacked under 900px, 3/9 split above.
- Sticky pillar head only ≥ 900px and only when the body is taller than the viewport.
- Cards: 1 col → 2 col → 3 col.

## 6. States
Static. Anchor navigation uses `scroll-margin-top` so sticky header does not cover headings.

## 7. Motion
None beyond global view transitions. No accordions, no hidden content: everything is crawlable.

## 8. Copy constraints
- Each pillar must have exactly four blocks: problem, work, deliverables, outcome.
- No pricing numbers; no guarantees (especially for SEO/AEO/GEO).
- "AEO" and "GEO" always expanded on first use in body copy.

## 9. A11y acceptance
H1 once; visually-hidden H2 before the at-a-glance grid so levels do not skip; each pillar is a section with an H2; deliverables are a list; contrast ≥ AA.

## 10. Risks
- The page is long; the at-a-glance grid is the mitigation.
- Service claims can drift into guarantees; copy review checks every outcome sentence.
