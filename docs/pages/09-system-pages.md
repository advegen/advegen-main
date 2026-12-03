# 09 System surfaces

**Routes and files:** `/redirects/`, `/thanks/`, `/404.html`, `/admin/`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`

## Redirects

`src/_data/redirects.json` maps old routes to current ones. `src/redirect.njk` renders one meta-refresh page per entry with a canonical target and `noindex, follow`, and keeps them out of collections and the sitemap.

| Old route | Current route |
|---|---|
| `/about/` | `/meet-advegen/` |
| `/muhammad-ali/` | `/team/` |
| `/abdul-hadi/` | `/team/` |
| `/ali-nisar/` | `/team/` |
| `/index/` | `/` |
| `/work/advegen-method/` | `/services/#content` |
| `/work/brand-breakdowns/` | `/work/` |
| `/work/advegen-website/` | `/meet-advegen/` |

The target URL is written with the `url` filter omitted on purpose: `HtmlBasePlugin` adds `PATH_PREFIX`, and applying the filter as well would double the prefix.

## Thanks

`/thanks/` confirms an enquiry and offers a route back. It is excluded from search discovery.

## 404

`/404.html` is a single-page apology with the three-line menu and a way home.

## Admin (opt-in)

Decap CMS lives in `src/admin/`. It edits `src/_data/work.json` and `src/_data/research.json` as file collections. It is **not built by default**: `eleventy.config.js` ignores `src/admin/**` and only copies it to `/admin/` when `CMS_ENABLED=true`. Even then, a small OAuth proxy is required before it can write, and editing a local file cannot reach the GitHub Pages deploy, which comes from the separate `advegen/advegen-main` mirror. Treat `/admin/` as an authoring convenience for local work, not a live editing surface.

## Machine surfaces

- `sitemap.xml`: generated from published pages only; redirects are excluded.
- `robots.txt`: allows crawling and points at the sitemap.
- `llms.txt`: a plain-language summary of the site, its pages, team, projects and research counts, noting that no market statistics are claimed.
- `manifest.webmanifest`: path-aware `start_url` and `scope`; installable.
