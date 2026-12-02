# UX Spec — System surfaces (`/admin/`, `/404`, `/thanks`, sitemap, robots, llms)

**Page index:** 10 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** make the non-marketing surfaces predictable: editors can publish without touching code, errors route people back, and crawlers/agents get correct instructions.
**Metric:** CMS publish succeeds first try; 404 exit rate to home ≥ 40%; zero sitemap entries that should be excluded; `llms.txt` fetched without error.

## 2. Mental model
**Before:** "These are invisible plumbing."
**After:** "They are small, deliberate surfaces with their own rules."

## 3. Wireframe (text)
- **/admin/** — Decap CMS login → collections (Projects, Partners, Editorial, Brand notes) → edit form → publish (commit).
- **/404** — label 404, oversized decorative "404", H1 "The page is not here.", lede, actions (Home / Services / Contact). No header nav duplication beyond the shared chrome.
- **/thanks/** — label "Enquiry received", H1 "Thank you.", lede with response time + email, actions (Work / Home).
- **/sitemap.xml** — `urlset` of all published pages except admin/404/thanks/sitemap itself.
- **/robots.txt** — allow all; disallow `/admin/`, `/thanks/`; sitemap pointer.
- **/llms.txt** — one-paragraph studio summary, core pages, people, public projects, notes.

## 4. Hierarchy
Admin: the collection list is the home; the field form is the only place to act. 404: the H1 is the message, the three actions are the recovery. Thanks: confirmation first, next step second.

## 5. Responsive
Admin is a third-party editor UI — responsive by its own design; no brand styling is imposed. 404/thanks use the same container and type scale as marketing pages. Sitemap/robots/llms are plain text/XML.

## 6. States
- Admin: logged out (GitHub OAuth via proxy), logged in, saving, commit failed, local backend mode for development.
- 404: static.
- Thanks: static; reachable only from the JS success path and direct URL.
- Sitemap: regenerated each build from `collections.all`.

## 7. Motion
None. No transitions on 404/thanks.

## 8. Copy constraints
- 404 must not blame the user; it must offer a way forward.
- Thanks must repeat the two-working-day promise honestly.
- `llms.txt` must not claim the editorial section is live while it is not.
- Admin page sets `noindex, nofollow`.

## 9. A11y acceptance
404/thanks each have one H1 and real link buttons; decorative big "404" is `aria-hidden`; admin inherits Decap's accessibility, which is not ours to certify — documented as a dependency. `robots.txt`/`llms.txt` are UTF-8 plain text.

## 10. Risks
- Decap requires an OAuth proxy on a static host; login will fail until `base_url` is set.
- The admin UI is loaded from unpkg, so the CSP `script-src 'self'` is deliberately not applied to `/admin/` (separate static HTML, no meta CSP).
- Sitemap must keep excluding `/admin/`, `/404`, `/thanks`; a new excluded route must be added to the filter or it leaks into search.
