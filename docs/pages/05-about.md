# Page Doc — About (`/about/`)

**Page index:** 05 · **Template:** `src/about.njk`
**Last verified:** 2026-12-02
**Screenshot:** [desktop](../screenshots/about.png)

## 1. Purpose
Explain the studio: what it is, the philosophy and its order, vision and mission, and the operating standards that constrain the work. Route interested readers to the founder portfolio.

## 2. Audience & entry points
Prospects comparing studios; partners checking legitimacy; visitors from the header nav "About" and from `/muhammad-ali`.

## 3. Content source
| Claim | Source |
|---|---|
| What Advegen is | Company Profile (what we do) |
| Philosophy | Company Profile + Brand Kit voice |
| Vision / Mission | Company Profile (verbatim-adapted) |
| Operating standards | Derived from Brand Kit + build rules (no invented proof) |
| Founder identity | Locked decision: Muhammad Ali is the founder |
| Editorial practice mention | Plan (editorial feed deferred; no name yet — D8) |

## 4. Structure
Intro → what → pullquote → philosophy → vision/mission → standards → founder → CTA.

## 5. Components used
`.page-intro`, `.split--wide`, `.prose`, `.pullquote`, `.section--mist`, `.section-head`, `.row-list`, `.grid-2`, `.card`, `.section--wash`, `.link-arrow`, `partials/cta.njk`.

## 6. Data contract
No dynamic data. All copy is in the template; name/link to founder is hard-coded to `/muhammad-ali/`. Site-level name, tagline and contact come from `site.json` via the layout.

## 7. States
Static. No empty/loading/error states.

## 8. Accessibility
One H1, sequential H2/H3. Philosophy is an `<ol>` of three items with visible numbers. Pullquote uses `blockquote` + `cite`. Cards are short articles with heading-first structure.

## 9. Performance
Text-only, no images. Uses the shared CSS bundle; no extra JS.

## 10. SEO / AEO
- Title: `About — A strategy-led branding studio | Advegen`
- Organization JSON-LD comes from the layout (sitewide), so this page reinforces entity facts (name, philosophy, founder).
- Internal links: `/muhammad-ali/`, `/services/`, `/work/`, CTA to `/contact/`.
- No `foundingDate` or `numberOfEmployees` published, by honesty rule.

## 11. Open items
- Add the editorial practice name and link once D8 is decided.
- Add a real studio timeline only when dates can be evidenced.
- Consider a short "how we are different" comparison once there are approved case studies.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build; philosophy, standards, founder handoff |
