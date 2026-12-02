# UX Spec — Work (`/work/`)

**Page index:** 03 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** provide proof without inventing it, and filter out bad-fit enquiries.
**Metric:** case-card clicks ≥ 25% of visitors; `/contact` clicks ≥ 6%; reduced "not a fit" enquiries.

## 2. Mental model
**Before:** "Where are the logos?"
**After:** "They are honest about what they can and cannot show — and they have a method and public projects."

## 3. Wireframe (text)
1. Intro — H1 "Public proof, in progress."
2. `#projects` — three public project cards
3. Notice — why client work is not displayed by default
4. Selected engagements — baseline / decision / result (the case-study contract)
5. `#partners` — partner categories, names withheld until agreed
6. Selective fit — good fit / not a fit, two columns
7. CTA band

## 4. Hierarchy
**First:** the honesty statement. **One action:** read a public project or start a conversation.

## 5. Responsive
Case cards stack under 820px; the two-column fit filter stacks; partner rows collapse to single column.

## 6. States
Empty state: if no projects exist, the loop renders nothing and the notice + "selected engagements" section carry the page. Detail pages are generated per project.

## 7. Motion
Global view transitions only. No hover-only information.

## 8. Copy constraints
- Never name a client without permission.
- Never publish a metric that cannot be evidenced.
- The "not a fit" list must be specific, not humble-bragging.

## 9. A11y acceptance
Each case card is one link with a heading inside; no nested links. Tags are decorative text. H1 → H2 → H3 order. Contrast AA.

## 10. Risks
- A thin portfolio reads as inexperience. Mitigated by public projects and the method, not by fake logos.
- The page must be revisited when the first real case study is approved.
