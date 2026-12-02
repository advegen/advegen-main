# Page Doc — Legal (`/privacy/`, `/terms/`)

**Page index:** 09 · **Templates:** `src/privacy.md`, `src/terms.md` · **Layout:** `src/_includes/layouts/legal.njk`
**Last verified:** 2026-12-02
**Screenshot:** [privacy](../screenshots/privacy.png)

## 1. Purpose
Publish the data-handling policy and the site terms in plain language, matching exactly what the built site does.

## 2. Audience & entry points
Prospects checking how their enquiry is handled; anyone following the footer's Privacy/Terms links; the consent line on `/contact/`.

## 3. Content source
| Claim | Source of truth |
|---|---|
| Form processor = Web3Forms | `site.form.provider` / actual endpoint |
| No advertising cookies or trackers | Current build loads none |
| Analytics not enabled | `site.analytics.enabled: false` |
| Data request contact | `site.email` (placeholder flagged) |
| Governing law: Pakistan | Studio location |
| No guaranteed results | Honesty rule + `/terms` |

## 4. Structure
Legal layout header (H1 + updated date) → markdown prose with H2 sections → contact line.

## 5. Components used
`layouts/legal.njk`, `.prose`, shared header/footer, `.cta-band` (via layout or page), `.label`.

## 6. Data contract
Front matter: `title`, `description`, `updated` (human-readable date string). Layout renders the date as text. Email comes from `site.email` where linked.

## 7. States
Static. Nothing dynamic. Amendments are content commits with an updated `updated` field.

## 8. Accessibility
Single H1; H2 sections; readable measure; underlined inline links; date is selectable text; no colour-only meaning; AA contrast.

## 9. Performance
Text-only; no images; shared CSS/JS only.

## 10. SEO / AEO
- Titles: `Privacy Policy`, `Terms of Use` (layout appends context as configured).
- Indexable and in `sitemap.xml`; linked from the footer and the contact consent line.
- Not `noindex` — trust pages should be findable.
- No legal `Organization` claims added beyond the sitewide graph.

## 11. Open items
- Replace `hello@advegen.com` with a provisioned inbox; clear `emailIsPlaceholder`.
- Update `/privacy/` in the same commit that enables analytics, naming the provider.
- Lawyer review before paid engagements scale.
- Add a cookie note only if a cookie-setting tool is introduced.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial privacy + terms; Web3Forms named; no-analytics statement |
