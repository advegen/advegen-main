# Page Doc — Muhammad Ali (`/muhammad-ali/`)

**Page index:** 07 · **Template:** `src/muhammad-ali.njk`
**Last verified:** 2026-12-02
**Screenshot:** [desktop](../screenshots/muhammad-ali.png)

## 1. Purpose
A standalone founder portfolio in the Advegen theme: who Muhammad Ali is, what he works on, a line of belief, and the public work — with a direct path back to the studio.

## 2. Audience & entry points
People searching the founder's name; prospective clients referred to Muhammad Ali directly; partners vetting the studio; visitors from `/about` "The founder" block.

## 3. Content source
| Claim | Source |
|---|---|
| Role "Founder" | Locked decision D5 |
| Focus areas | Derivation from services + method; kept to four |
| Pullquote | Approved founder line from the company profile/pitch (reused, not invented) |
| Selected work | `collections.projects | limit(2)` |
| LinkedIn | `site.founder.linkedin` |

## 4. Structure
Person hero → focus → pullquote → selected work → CTA.

## 5. Components used
`.person-hero`, `.person-links`, `.monogram`, `.split--wide`, `.focus-item`, `.pullquote`, `.section-head`, `.grid-2`, `.project-card`, `.project-meta`, `.link-arrow`, `partials/cta.njk`.

## 6. Data contract
- `site.founder.name`, `site.founder.linkedin` → hero and LinkedIn link.
- `collections.projects` sorted by `order`, limited to 2.
- ProfilePage JSON-LD: `Person` (name, jobTitle, worksFor → Organization `@id`, url, sameAs LinkedIn).
- `ogType: profile`.

## 7. States
Static hero and focus. Selected work degrades to empty if no projects; the link to `/work/` remains. No loading state.

## 8. Accessibility
Single H1; monogram `aria-hidden="true"`; focus items H3 under one H2; project cards are `<a>` blocks with an `<h3>` inside; external LinkedIn link uses `rel="noopener"` and visible text; skip-link and focus styles inherited.

## 9. Performance
No photos, no images beyond the shared header/footer icon. Font preloads shared. One extra inline JSON-LD block.

## 10. SEO / AEO
- Title: `Muhammad Ali — Founder, Advegen | Portfolio`
- `ProfilePage` + `Person` schema; `worksFor` points at the sitewide Organization node so the two entities connect.
- Canonical `/muhammad-ali/`; disambiguates from the company page.
- Legacy `/ali-nisar/` serves a `noindex` meta-refresh alias with the same canonical.
- Internal links: `/contact/`, `/work/`, project pages, `/about/`.

## 11. Open items
- Portrait photograph (opt-in) with width/height; replace monogram when available.
- Real `sameAs` list beyond LinkedIn once other profiles are confirmed.
- Add talks, writing or recognition only when evidenced.
- Consider `Person` `knowsAbout` from the focus list.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build; monogram hero; ProfilePage schema |
| 2026-12-02 | Founder renamed from Ali Nisar; route, schema, links, docs and legacy alias updated |
