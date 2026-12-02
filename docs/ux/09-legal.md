# UX Spec — Legal (`/privacy/`, `/terms/`)

**Page index:** 09 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** be scannable and honest about data handling and site terms, so a cautious visitor can find the answer in under a minute.
**Metric:** low traffic expected; success is that every claim matches what the site actually does (provider named, no analytics loaded, placeholder email flagged).

## 2. Mental model
**Before:** "Standard legalese, probably copied."
**After:** "It names the actual form provider, says no trackers are loaded, and gives a real way to ask for deletion."

## 3. Wireframe (text)
1. Legal header — H1 (title), "Last updated" date
2. Body — prose sections with H2s, short paragraphs
3. Contact line at the end
4. Standard header/footer + CTA

## 4. Hierarchy
**First:** the updated date, so freshness is visible. **One action:** email the studio if something is unclear.

## 5. Responsive
Single column, max measure ~68ch. No tables in v1. Headings and paragraphs scale with the type tokens.

## 6. States
Static markdown. If a new processor is added (e.g. analytics), the policy must be edited in the same change — not after.

## 7. Motion
None.

## 8. Copy constraints
- Name the real provider (Web3Forms). Never say "our servers" for something a third party processes.
- Do not claim compliance certifications that have not been obtained.
- Placeholder email must be flagged internally (`emailIsPlaceholder: true`) and replaced before launch.
- Governing law is Pakistan (studio location), consistent with the company profile.
- "No analytics loaded" must remain true while `analytics.enabled` is false.

## 9. A11y acceptance
One H1 per page; H2 section order; prose links are underlined; updated date is real text, not an image; contrast AA; long-form line length capped for readability; no justified text.

## 10. Risks
- Privacy text can drift from actual behaviour (e.g., enabling analytics without updating the page). Mitigated by making the policy update part of the enablement checklist.
- Placeholder email in a legal page is a real gap — must be resolved before launch.
- Legal pages are not legal advice; a lawyer review is recommended before scaling.
