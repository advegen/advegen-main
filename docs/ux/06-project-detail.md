# UX Spec — Project detail (`/work/<slug>/`)

**Page index:** 06 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** let a reader inspect a single project's reasoning, not just its surface.
**Metric:** read-through to the CTA ≥ 30%; return to `/work` or `/services` ≥ 10%; no bounce after the intro.

## 2. Mental model
**Before:** "A portfolio card with a pretty picture."
**After:** "I can see the decisions, the constraints and the outcome — and the studio wrote it plainly."

## 3. Wireframe (text)
1. Intro — breadcrumb, status · year label, H1 (project title), summary lede, tags
2. Body — two columns:
   - Left aside — status, year, studio link
   - Right prose — the project narrative from markdown
3. CTA band

## 4. Hierarchy
**First:** the project title and one-line summary. **One action:** start a conversation about similar work. The aside is reference, not navigation.

## 5. Responsive
Split collapses under 900px: aside becomes a compact meta block under the intro, prose full width. Tags wrap. Long code or lists stay within measure.

## 6. States
- Rendered from one markdown file per project via pagination.
- If a project is unpublished, no page is generated — no empty state exists.
- Missing optional fields (cover image) are simply absent; layout does not depend on them.

## 7. Motion
None beyond global view transitions. No hero image animation.

## 8. Copy constraints
- Same case-study contract as `/work`: baseline → decision → result where a client result is claimed.
- No metric without evidence; the studio's own projects may describe outcomes qualitatively.
- Status label must be truthful ("Live", "In use", "In development").

## 9. A11y acceptance
One H1 (title); intro label is not a heading; aside `<dl>` reads correctly; breadcrumb uses `aria-current="page"`; tags are text, not links; prose headings start at H2; contrast AA; focus order follows DOM.

## 10. Risks
- Only the studio's own three projects exist — detail pages risk feeling thin. Mitigated by writing each as a decision record, not a gallery.
- CreativeWork JSON-LD needs a real date; currently year-01-01 is approximate. Refine when exact dates exist.
