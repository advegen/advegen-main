# Advegen — Website

The Advegen studio site: a strategy-led branding and consulting practice. Static HTML generated with Eleventy, styled with hand-written CSS from the Brand Kit, deployed to GitHub Pages.

The interface follows **Advegen — Master UI Specification v1.0**: a full-viewport Start Screen on the home route, a flat editorial grid of 1px hairlines and `0px` radii, and a shared stepped index drawer. The home route leads with an editorial cover and an index that opens on demand. There are no gradients, shadows, glow effects, stock imagery or decorative motion.

## Screenshots

| Start Screen | Index drawer | Contact |
|:--:|:--:|:--:|
| <img src="docs/screenshots/home.png" width="300" alt="Advegen Start Screen"> | <img src="docs/screenshots/drawer.png" width="300" alt="Advegen index drawer"> | <img src="docs/screenshots/contact.png" width="300" alt="Advegen contact page"> |

[Full screenshot gallery](docs/screenshots/README.md) — every page at 1440px, plus 390px mobile captures of the Start Screen, drawer, services and home.

## Stack

| Layer | Choice |
|---|---|
| Generator | Eleventy 3 (Nunjucks, ESM config) |
| Styling | Hand-written CSS, cascade layers, self-hosted variable fonts |
| Behaviour | TypeScript (strict), bundled with esbuild |
| CSS build | Lightning CSS (bundle + minify) |
| Hosting | GitHub Pages via Actions |
| Forms | Web3Forms (free tier), behind a data-driven adapter |
| CMS | Decap CMS at `/admin` (needs an OAuth proxy — see below) |

No client framework. No Tailwind. No animation library. That is deliberate.

## Local development

```bash
npm install
npm run build     # clean, render Eleventy, bundle CSS and TS
npm start         # build, then serve and watch
```

Node 20+ required (CI uses 22).

## Scripts

| Script | What it does |
|---|---|
| `npm run build` | Clean, render Eleventy, bundle CSS and TS |
| `npm run build:site` | Eleventy only |
| `npm run build:assets` | CSS and TS only |
| `npm run check:brand` | Fails if a banned brand value appears in `src/` |
| `npm run check:html` | `html-validate` over `_site` |
| `npm run check` | Brand guard, build, HTML validation |
| `npx tsc --noEmit` | Type check the TypeScript sources |

## Structure

```
src/
  _data/site.json          studio facts, navigation, stairs, form config
  _data/services.json      the five service pillars + process
  _includes/layouts/       start (home), base (inner pages), legal
  _includes/partials/      head, top bar, footer, CTA, index drawer
  assets/css/              tokens, fonts, base, layout, components, frame, pages
  assets/ts/               main + contact form
  assets/fonts/            League Spartan + Manrope (OFL 1.1)
  assets/img/              logo, favicons, OG image
  content/                 projects, partners, resources, brands
  admin/                   Decap CMS
docs/
  README.md                documentation index
  ux/                      per-page UX specifications
  pages/                   per-page implementation docs
  design/                  UI specification integration map
  adr/                     architecture decision records
scripts/                   asset pipeline and brand guard
```

### Layout system

- **Start Screen** (`layouts/start.njk`, home only): `100dvh` grid with a 64px left rail, 48px top and bottom tapes and an editorial cover — kicker/place rule, real-text headline, one lede, two actions, a deep-purple reverse-logo panel and a five-pillar service index. `INDEX 05` in the top tape opens the shared drawer. Collapses to a scrolling 56px mobile bar, 40px top tape and 44px bottom tape below 768px.
- **Top bar** (`layouts/base.njk`, all inner routes): 56px bar with brand mark, centred page index label (`pageIndex` front matter), `Index` button and CTA.
- **Index drawer** (`partials/index-drawer.njk`): native `<dialog>`, shared by every route, deep-purple ground, stepped numbering, focus trap, Escape and scroll lock.
- **Cascade layers**: `reset, base, layout, components, frame, pages`. `frame.css` owns the start screen, top bar, tapes, ticker, stairs and drawer.

## Documentation

- [Documentation index](docs/README.md) — all UX specs and page docs.
- [UI specification integration map](docs/design/ui-spec-integration.md) — how each section of the UI spec is implemented, including deliberate deviations.
- [ADR-0008: Start-screen UI](docs/adr/0008-start-screen-ui.md) — architecture decision and alternatives.
- [ADR-0009: Editorial cover home](docs/adr/0009-editorial-cover-home.md) — on-demand index and the current home layout.
- [Backup, restore and deployment](docs/operations/backup.md) — private mirrors, release snapshots and Pages setup.
- [Home UX](docs/ux/01-home.md) · [Home page doc](docs/pages/01-home.md)

## Deployment

**Live preview:** <https://advegen.github.io/advegen-main/>

The site deploys from the SHA-1 mirror `advegen/advegen-main`; the GitHub Actions runner cannot check out the SHA-256 source repository. `deploy.yml` builds `_site` and publishes it to Pages, while `ci.yml` runs the brand guard, type check, build and HTML validation in the same mirror.

The build uses a path prefix while the site is on the project URL. Set the `PATH_PREFIX` repository variable to `/` when `advegen.com` is live, then add `CNAME` and enable **Enforce HTTPS**.

See [backup and deployment](docs/operations/backup.md) for the full procedure.

## Backups

- Private mirrors: `advegen/advegen-main-backup` and `advegen/advegen-main-shadow`.
- Public mirrors: `advegen/advegen-main` (site) and `advegen/advegen-documentation` (docs).
- Release snapshots: a full-ref Git bundle plus source and build zips with SHA-256 checksums.
- Restore and mirroring commands: [docs/operations/backup.md](docs/operations/backup.md).

## Before going live

1. **Form key.** Replace `REPLACE_WITH_WEB3FORMS_ACCESS_KEY` in `src/_data/site.json` with a real Web3Forms access key, and lock the domain to `advegen.com` in the Web3Forms dashboard.
2. **Email.** `hello@advegen.com` is used across the site but is not provisioned yet. Create the mailbox (or change `site.email`).
3. **Domain.** Add a `CNAME` file containing `advegen.com` and enable Enforce HTTPS in the repository's Pages settings.
4. **CMS.** Deploy a small OAuth proxy and set `base_url` in `src/admin/config.yml`.
5. **Analytics.** If used, set `analytics.enabled` and `analytics.src`, then add the provider to the CSP in `src/_includes/partials/head.njk`.
6. **Logo.** The Brand Kit supplies raster only. Request the official SVG before any large-format use.

## Editing content

Content lives in Markdown with front matter. Projects, partners, resources and brand notes are editable through `/admin` once the OAuth proxy is configured, or directly in Git.

## Fonts

League Spartan and Manrope are self-hosted under the SIL Open Font License 1.1. The licence text is in `src/assets/fonts/OFL.txt`.

## Licence

Site code and content © Advegen. The repository is public for transparency and deployment; it is not an open-source grant. The existing `LICENSE` file in this repository is the project's own and should be reviewed before redistribution.
