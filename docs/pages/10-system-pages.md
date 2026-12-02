# Page Doc — System surfaces

**Page index:** 10 · **Templates:** `src/admin/index.html`, `src/admin/config.yml`, `src/404.njk`, `src/thanks.njk`, `src/sitemap.njk`, `src/robots.njk`, `src/llms.njk`, `src/ali-nisar.njk`
**Last verified:** 2026-12-02
**Screenshots:** [404](../screenshots/404.png) · [thanks](../screenshots/thanks.png)

## 1. Purpose
Cover everything that is not a marketing page but is required for the site to function: content editing, error recovery, confirmation, and crawler/agent instructions.

## 2. Audience & entry points
- `/admin/` — Muhammad Ali / editors.
- `/404` — anyone with an old or mistyped URL.
- `/ali-nisar/` — old founder route; redirects to `/muhammad-ali/`.
- `/thanks/` — form submitters (JS success redirect) and direct visits.
- `sitemap.xml` — search engines.
- `robots.txt` — crawlers.
- `llms.txt` — LLM crawlers and answer engines.

## 3. Content source
| Surface | Source |
|---|---|
| Admin collections | `config.yml` folders under `src/content/*` |
| 404 copy | Template |
| Thanks copy | Template + `site.email` |
| Sitemap | `collections.all` filtered |
| Robots | `robots.njk`, processed with `siteUrl` |
| llms.txt | Static, mirrors site facts |

## 4. Structure
- Admin: single HTML shell + `#nc-root` + Decap bundle from unpkg + `config.yml`.
- 404: `.notfound` section with label, decorative number, H1, lede, actions.
- Thanks: `.section` with label, H1, lede, actions.
- Sitemap: `urlset` loop with `dateISO`.
- Robots: user-agent rules plus an absolute `Sitemap:` line.
- Alias: `noindex` document with canonical and zero-delay meta refresh.
- llms: H1, blockquote summary, H2 sections with bullet links.

## 5. Components used
`.notfound`, `.big`, `.hero-actions`, `.section`, `.label`, `.lede`, `.btn`, `.link-arrow`; shared header/footer via base layout (404, thanks). Admin uses no site CSS.

## 6. Data contract
- Admin: `backend.github` (`advegen/Advegen-Website-Main`, branch `main`), `local_backend: true`, `media_folder` → `src/assets/img/uploads`, collections `projects|partners|resources|brands`.
- 404: `permalink: /404.html`, excluded from collections.
- Thanks: `permalink: /thanks/`, excluded.
- Sitemap: excludes `/admin/`, `/404.html`, `/thanks/`, `/sitemap.xml`, and the `/ali-nisar/` alias.
- Robots: disallows `/admin/`, `/thanks/`; points to the sitemap at `siteUrl`.
- Alias: excluded from collections and sitemap; canonical points to `/muhammad-ali/`.

## 7. States
- Admin: logged out → OAuth; logged in → collections; save → commit to `main`; failure → Decap error toast. OAuth proxy not yet configured (commented `base_url`).
- 404/thanks: static.
- Sitemap: rebuilt every deploy.

## 8. Accessibility
- 404/thanks: single H1, decorative 404 hidden, buttons are links with text.
- Admin: Decap's own UI; treated as third-party, not audited here — acceptable because it is noindex and internal.

## 9. Performance
- Admin loads a large third-party bundle on demand only; not part of the public budget.
- 404/thanks are text-only.
- Sitemap/robots/llms are tiny.

## 10. SEO / AEO
- `/admin/` `noindex, nofollow` + robots disallow.
- `/thanks/` disallowed in robots, excluded from sitemap.
- `llms.txt` is an informal proposal, not a standard; content kept factual and current.
- Sitemap lists canonical URLs only, with `lastmod` from page dates and an origin from `SITE_URL`.
- Canonical, Open Graph and JSON-LD use the same `SITE_URL`, so the project Pages preview never advertises the unlaunched domain.

## 11. Open items
- Configure Decap GitHub OAuth proxy (`base_url`, `auth_endpoint`) before using `/admin/` in production.
- Confirm `resources`/`brands` CMS collections have matching collection filters and templates before the editorial section opens.
- Re-check sitemap exclusions whenever a new non-indexable route is added.
- Revisit `llms.txt` if/when an official spec stabilises.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial admin, 404, thanks, sitemap, robots, llms.txt |
| 2026-12-02 | Robots moved to `robots.njk`; `SITE_URL` drives absolute URLs; `/ali-nisar/` alias added |
