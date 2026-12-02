# UX Spec — About (`/about/`)

**Page index:** 05 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** state what Advegen is, what it believes, and how it behaves — in under two minutes of reading.
**Metric:** `/muhammad-ali` click-through ≥ 8%; `/services` or `/work` click-through ≥ 12%; scroll to the standards section ≥ 45%.

## 2. Mental model
**Before:** "Is this a real studio or a one-person shop with a big promise?"
**After:** "It is a small, founder-led studio with a clear philosophy and explicit operating rules."

## 3. Wireframe (text)
1. Intro — H1 "A studio built around a single question."
2. What Advegen is — label + prose
3. Pullquote — "Understand people. Shape perception. Build brands."
4. Philosophy (mist) — three numbered verbs
5. Vision / Mission — two columns
6. Operating standards (wash) — 4 cards
7. Founder — Muhammad Ali, link to portfolio
8. CTA band

## 4. Hierarchy
**First:** the founding question, because it explains the studio better than an "about" paragraph. **One action:** meet the founder or see the services.

## 5. Responsive
Split rows stack above 900px; the philosophy row-list stays single-column with the number in a fixed gutter; cards go 2×2 → 1 column at 640px.

## 6. States
Static content page — no data-driven states. If the founder link changes, the split block still stands alone.

## 7. Motion
None beyond global view transitions. The pullquote is static, not a carousel.

## 8. Copy constraints
- No founding date, headcount or office claim that the company profile does not support.
- "No invented proof" must be lived: no implied client roster on this page.
- Vision and mission are verbatim-adapted from the company profile, not expanded.
- Founder paragraph must not inflate Muhammad Ali into a team.

## 9. A11y acceptance
One H1; ordered list for the three verbs; cards are H3 under one H2 per section; pullquote is a `blockquote` with `cite`; links are underlined on hover and focus; contrast AA on mist and wash backgrounds.

## 10. Risks
- A philosophy page can read as abstract. Mitigated by the concrete operating standards directly after it.
- Overlap with `/muhammad-ali` — kept separate by scope: company belief here, personal portfolio there.
