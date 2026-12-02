# Page Doc — Project detail (`/work/<slug>/`)

**Page index:** 06 · **Template:** `src/work/project.njk` · **Content:** `src/content/projects/*.md`
**Last verified:** 2026-12-02
**Screenshot:** [desktop](../screenshots/project.png)

## 1. Purpose
Give each public project its own URL and a readable decision record, and provide structured data for search and answer engines.

## 2. Audience & entry points
Visitors who clicked a case card on `/work` or the home page; people evaluating how the studio thinks; search arrivals on project names.

## 3. Content source
| Field | Source |
|---|---|
| Title, summary, status, year, tags | Project front matter |
| Body narrative | Project markdown body |
| Studio attribution | Hard-coded link to `/about/` |
| Canonical / OG | Layout + `site.url` |

## 4. Structure
Intro (crumb, label, H1, summary, tags) → split aside + prose → CTA.

## 5. Components used
`.page-intro`, `.breadcrumbs`, `.tags`, `.tag`, `.split--wide`, `.contact-list`, `.label--muted`, `.prose`, `partials/cta.njk`.

## 6. Data contract
Front matter: `title` (string), `slug` (string, used in permalink), `order` (number, sort), `status`, `year` (number), `summary`, `tags[]`.
Computed: `title` → `"<title> — Advegen"`, `description` → `summary`.
Permalink: `/work/{{ project.data.slug }}/` via pagination over `collections.projects` (size 1).

## 7. States
One page per published markdown file. No drafts collection yet — adding `draft: true` requires a filter in `eleventy.config.js` before client cases are written.

## 8. Accessibility
Breadcrumb nav labelled; `aria-current="page"` on the last crumb; single H1; aside uses `<dl>`; prose starts at H2; tags announced as a list of text chips.

## 9. Performance
Text-first; no images in v1. Shared CSS/JS only. The JSON-LD block is small and inline.

## 10. SEO / AEO
- Title: `<project title> — Advegen`; description from summary.
- `ogType: article`.
- CreativeWork JSON-LD: `name`, `description`, `datePublished`, `creator` → Organization `@id`, `url`.
- Breadcrumbs link back to `/work/`; CTA and aside link to `/about/` and `/contact/`.
- No `review` or `aggregateRating`.

## 11. Open items
- Exact publication dates instead of `year-01-01`.
- Optional cover image (with width/height to protect CLS).
- Draft flag + filter before client work is added.
- Extend JSON-LD with `about` / `keywords` when tags stabilise.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build; three project pages generated |
