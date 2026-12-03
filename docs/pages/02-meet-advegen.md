# 02 Meet Advegen

**Route:** `/meet-advegen/`
**Layout:** `layouts/base.njk`
**Source:** `src/meet-advegen.njk`
**Title:** Meet Advegen: a strategy-led branding studio

## Intent

Consolidates the old About page and carries the studio's point of view. It explains what Advegen is, the philosophy, the vision and mission, the operating standards, the team link and the research framework. It is the page that answers "who are you and how do you think".

## Sections

1. **Intro:** breadcrumb, label, H1, lede.
2. **What Advegen is:** strategy-led branding and consulting, the three connected capabilities, the editorial practice.
3. **Philosophy pullquote:** Understand people. Shape perception. Build brands.
4. **Three verbs:** understand, shape, build, each with a short explanation.
5. **Vision and mission.**
6. **Research (`#research`):** six framework counts from `src/_data/research.json` with an explicit note that they are framework counts, not market statistics.
7. **Operating standards:** how work is run.
8. **Team link and CTA.**

## Data

- Research points come from `research.json`; the intro and note are rendered from the same file.
- Team facts link to `/team/`.

## Notes

- The `#research` hash is linked from the three-line menu and the Start menu, so the id must stay.
- The JSON-LD block is an `AboutPage` whose `mainEntity` is the organization `@id`.
