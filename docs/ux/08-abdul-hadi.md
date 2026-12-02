# UX Spec — Abdul Hadi (`/abdul-hadi/`)

**Page index:** 08 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** give Abdul Hadi a truthful, dignified one-off page inside Advegen — enough for a search result or a shared link, without inventing a role, team or portfolio.
**Metric:** low traffic is acceptable; the success condition is accuracy, not conversions. `/contact/` and `/about/` click-through only matter if the page is reached.

## 2. Mental model
**Before:** "Who is this, and what do they do here?"
**After:** "A contract contributor inside the studio. The page says that plainly and does not oversell it."

## 3. Wireframe (text)
1. Person hero — label "Advegen · Contributor", H1 "Abdul Hadi", lede, two actions (Work with Advegen, About the studio), AH monogram
2. At Advegen — short prose, explicitly says the page is deliberately short
3. The studio (mist) — what Advegen is + link to `/about/`
4. CTA band

## 4. Hierarchy
**First:** the relationship to Advegen ("contributor", "contract basis"). **One action:** go to the studio's contact or about page — this page is not a separate business.

## 5. Responsive
Same two-column person hero as `/muhammad-ali`; stacks under 860px with the monogram below the actions. Prose stays within measure.

## 6. States
Static. No project collection — intentionally, because there is no approved public work to list. Nothing here is a "coming soon" placeholder.

## 7. Motion
None beyond global view transitions.

## 8. Copy constraints
- Never describe Abdul Hadi as a founder, partner, head of anything, or a separate agency.
- Never imply client ownership or a client roster.
- Keep "contract basis" and "contributor" as the relationship language.
- Do not add a fake portfolio, headshot or testimonial to fill the page.
- No personal contact details; route everything through the studio.

## 9. A11y acceptance
One H1; monogram `aria-hidden="true"`; one H2 per section; links have visible text; contrast AA; same skip-link and focus behaviour as the rest of the site.

## 10. Risks
- A thin page can look like an error or an afterthought. Mitigated by naming that it is deliberately short and tying it to the same evidence rule as case studies.
- Risk of future copy drift overstating the role. Mitigated by this spec and the honesty rule in the brand docs.
