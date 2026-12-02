# Page Doc — Abdul Hadi (`/abdul-hadi/`)

**Page index:** 08 · **Template:** `src/abdul-hadi.njk`
**Last verified:** 2026-12-02
**Screenshot:** [desktop](../screenshots/abdul-hadi.png)

## 1. Purpose
A single, honest page that establishes Abdul Hadi's relationship to Advegen (contract contributor) and routes any interest back to the studio.

## 2. Audience & entry points
People who were given the name or link directly; anyone checking whether Abdul Hadi is part of Advegen; search arrivals on the name.

## 3. Content source
| Claim | Source |
|---|---|
| "Contributor", "contract basis" | Locked decision D6 |
| "Builds industry experience inside the studio" | Brief (barter arrangement), stated neutrally |
| No public work | Honesty rule — nothing published until ready and agreed |
| Studio description | Company Profile / `/about` |

## 4. Structure
Person hero → at Advegen → the studio (mist) → CTA.

## 5. Components used
`.person-hero`, `.person-links`, `.monogram`, `.split--wide`, `.prose`, `.section--mist`, `.link-arrow`, `partials/cta.njk`.

## 6. Data contract
No collection data. ProfilePage JSON-LD with `Person` (name, worksFor → Organization `@id`, url). `ogType: profile`. No `jobTitle` is published, deliberately.

## 7. States
Static, intentionally minimal. No empty/loading/error states because there is no dynamic content.

## 8. Accessibility
Single H1; decorative monogram hidden from AT; two-column splits collapse cleanly; link text is descriptive ("Read about Advegen", not "here"); contrast AA on mist.

## 9. Performance
No images beyond shared chrome; text-only sections; same single JS bundle.

## 10. SEO / AEO
- Title: `Abdul Hadi — Advegen`
- `ProfilePage` + `Person` schema links the person to the studio entity without claiming a title.
- Should be reachable by URL and in `sitemap.xml`; not promoted in the main navigation.
- No `sameAs`, no credentials — nothing that cannot be verified.

## 11. Open items
- If a public contribution is approved later, add a short, attributed credit here (with consent).
- Decide whether the page should be `noindex` if it is purely personal and not intended for search; currently indexable.
- Do not add contact details without explicit consent.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build; deliberately short page; contract-contributor framing |
