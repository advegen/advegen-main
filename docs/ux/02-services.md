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
2. The hierarchy — Branding as the root panel, five branches beneath it (brand strategy, brand voice, SEO, AEO & GEO, content strategy), each with leaves
3. Two rooted trees — Content and Omnichannel marketing, each a branch grid with its own leaves
4. Pillars ×5 — sticky heading left, body right: problem / what we do / deliverables / outcome
5. Strategy band (mist) — the cross-cutting layer
6. Process — four steps
7. Engagement models — three rows
8. Tools — strategy / growth / architecture
9. CTA band
10. Footer

## 4. Hierarchy
**First:** the tree — branding as the purview, everything else inside it. **One action:** start a conversation. Anchors allow deep links from the home page and search results; every branch title links to its pillar.

## 5. Responsive
- Tree branches: one row of five at wide widths; flex-wrap drops to four, then two, then one, with the last item stretching rather than leaving a hole.
- Forest: two cards side by side ≥ 768px, stacked below; branches inside each card are 2×2, then one column.
- Pillar: stacked under 900px, 3/9 split above.
- Sticky pillar head only ≥ 900px and only when the body is taller than the viewport.
- Cards: 1 col → 2 col → 3 col.

## 6. States
- Tree branches use native `<details open>`. Open by default so everything is crawlable and visible; the disclosure is an optional collapse, with a plus/minus indicator.
- Anchor navigation uses `scroll-margin-top` so the sticky header does not cover headings.

## 7. Motion
Branch disclosure toggles its indicator over 220ms; global section reveal and view transitions apply. No content is hidden from search or no-JS: `<details open>` renders the leaves in the HTML.

## 8. Copy constraints
- Each pillar must have exactly four blocks: problem, work, deliverables, outcome.
- Tree leaves are short labels, not sentences; they must match the deliverables they summarise.
- No pricing numbers; no guarantees (especially for SEO/AEO/GEO).
- "AEO" and "GEO" always expanded on first use in body copy.

## 9. A11y acceptance
H1 once; H2 for the hierarchy, H3 for the root and each standalone tree; each pillar is a section with an H2; deliverables and leaves are lists; `<summary>` is keyboard operable and exposes expanded state; branch links are real anchors; contrast ≥ AA in light and dark; the root panel is deep purple with white text in both themes.

## 10. Risks
- The page is long; the tree now carries the overview and the pillars carry the detail.
- `details` can be collapsed by the visitor, which hides leaves from view but not from the DOM or search engines.
- Service claims can drift into guarantees; copy review checks every outcome sentence.
