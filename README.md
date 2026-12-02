# Advegen — Website

The Advegen studio site: a strategy-led branding and consulting practice. Static HTML generated with Eleventy, styled with hand-written CSS from the Brand Kit, deployed to GitHub Pages.

The interface follows **Advegen — Master UI Specification v1.0**: a full-viewport Start Screen on the home route, a flat editorial grid of 1px hairlines and `0px` radii, and a shared stepped index drawer. The home route leads with an editorial cover and an index that opens on demand. Light and dark themes are both first-class, with a persistent toggle that follows the system preference by default. There are no gradients, shadows, glow effects, stock imagery or decorative motion.

## Screenshots

| Start Screen | Dark theme | Index drawer | Contact |
|:--:|:--:|:--:|:--:|
| <img src="docs/screenshots/home.png" width="260" alt="Advegen Start Screen"> | <img src="docs/screenshots/home-dark.png" width="260" alt="Advegen Start Screen in dark theme"> | <img src="docs/screenshots/drawer.png" width="260" alt="Advegen index drawer"> | <img src="docs/screenshots/contact.png" width="260" alt="Advegen contact page"> |

[Full screenshot gallery](docs/screenshots/README.md) — every page at 1440px, dark variants, and 390px mobile captures of the Start Screen, drawer, services and home.

## Highlights

- **Light and dark themes.** System-aware on first visit, persistent after a deliberate toggle, with an adaptive light/reverse brand mark. No flash, no inline scripts.
- **Editorial cover home.** Real-text headline, a deep-purple brand panel, a five-pillar service index, and a stepped index drawer that stays closed until asked for.
- **Omnichannel, named properly.** Branding, SEO, AEO & GEO, Content and Omnichannel Marketing, with strategy as the layer underneath.
- **Built for small screens.** 18px service titles, 16px body copy, 48px tapes and 40px touch targets at 390px; the layout holds at 320px without horizontal scroll.
- **Founder and contributor pages.** `/muhammad-ali/` is a standalone portfolio; `/abdul-hadi/` is a deliberately short contributor page. The old `/ali-nisar/` route redirects with `noindex`.
- **Accessible by construction.** Skip links, visible focus, reduced-motion handling, keyboard-operable drawer, live form validation, and a no-JS navigation fallback.
- **A real gap analysis.** See [docs/design/improvement-audit.md](docs/design/improvement-audit.md) for what is fixed and what remains before launch.

## Stack

| Layer | Choice |
|---|---|
| Generator | Eleventy 3 (Nunjucks, ESM config) |
| Styling | Hand-written CSS, cascade layers, self-hosted variable fonts |
| Theming | Semantic design tokens, `prefers-color-scheme`, persistent toggle |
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
  _data/siteUrl.js         absolute URL for canonicals, sitemap and schema (SITE_URL)
  _data/services.json      the five service pillars + process
  _includes/layouts/       start (home), base (inner pages), legal
  _includes/partials/      head, top bar, footer, CTA, index drawer, theme toggle, brand mark
  assets/css/              tokens, fonts, base, layout, components, frame, pages
  assets/ts/               main, contact form, theme bootstrapper
  assets/fonts/            League Spartan + Manrope (OFL 1.1)
  assets/img/              logo, favicons, OG image
  content/                 projects, partners, resources, brands
  admin/                   Decap CMS
  robots.njk               processed robots.txt
docs/
  README.md                documentation index
  ux/                      per-page UX specifications
  pages/                   per-page implementation docs
  design/                  UI specification map and improvement audit
  adr/                     architecture decision records
scripts/                   asset pipeline and brand guard
```

### Layout system

- **Start Screen** (`layouts/start.njk`, home only): `100dvh` grid with a 64px left rail, 48px top and bottom tapes and an editorial cover — kicker/place rule, real-text headline, one lede, two actions, a deep-purple reverse-logo panel and a five-pillar service index. `INDEX 05` in the top tape opens the shared drawer. Collapses to a scrolling 56px mobile bar, auto-height top tape and 48px bottom tape below 768px; the service index becomes a single column.
- **Top bar** (`layouts/base.njk`, all inner routes): 56px bar with brand mark, centred page index label (`pageIndex` front matter), theme toggle, `Index` button and CTA.
- **Index drawer** (`partials/index-drawer.njk`): native `<dialog>`, shared by every route, deep-purple ground, stepped numbering, focus trap, Escape and scroll lock.
- **Theming** (`assets/ts/theme.ts`, `tokens.css`): semantic tokens, `:root[data-theme="dark"]`, system preference fallback, `color-scheme`, and a head-loaded external script so the CSP stays inline-free.
- **Cascade layers**: `reset, base, layout, components, frame, pages`. `frame.css` owns the start screen, top bar, tapes, ticker, stairs and drawer.

## Documentation

- [Documentation index](docs/README.md) — all UX specs and page docs.
- [UI specification integration map](docs/design/ui-spec-integration.md) — how each section of the UI spec is implemented, including deliberate deviations.
- [Improvement audit](docs/design/improvement-audit.md) — what was fixed in the latest pass and the prioritised open roadmap.
- [ADR-0008: Start-screen UI](docs/adr/0008-start-screen-ui.md) — architecture decision and alternatives.
- [ADR-0009: Editorial cover home](docs/adr/0009-editorial-cover-home.md) — on-demand index and the current home layout.
- [Backup, restore and deployment](docs/operations/backup.md) — private mirrors, release snapshots and Pages setup.
- [Home UX](docs/ux/01-home.md) · [Home page doc](docs/pages/01-home.md)

## Deployment

**Live preview:** <https://advegen.github.io/advegen-main/>

The site deploys from the SHA-1 mirror `advegen/advegen-main`; the GitHub Actions runner cannot check out the SHA-256 source repository. `deploy.yml` builds `_site` and publishes it to Pages, while `ci.yml` runs the brand guard, type check, build and HTML validation in the same mirror.

The build uses a path prefix while the site is on the project URL. `SITE_URL` supplies the absolute origin for canonicals, Open Graph, the sitemap, robots and JSON-LD; the workflow derives it from the repository. Set both repository variables when `advegen.com` is live:

| Variable | Project URL | Custom domain |
|---|---|---|
| `PATH_PREFIX` | `/advegen-main/` | `/` |
| `SITE_URL` | `https://advegen.github.io/advegen-main` | `https://advegen.com` |

Then add `CNAME` and enable **Enforce HTTPS**.

See [backup and deployment](docs/operations/backup.md) for the full procedure.

## Backups

- Private mirrors: `advegen/advegen-main-backup` and `advegen/advegen-main-shadow`.
- Public mirrors: `advegen/advegen-main` (site) and `advegen/advegen-documentation` (docs).
- Release snapshots: a full-ref Git bundle plus source and build zips with SHA-256 checksums.
- Restore and mirroring commands: [docs/operations/backup.md](docs/operations/backup.md).

## Before going live

1. **Form key.** Replace `REPLACE_WITH_WEB3FORMS_ACCESS_KEY` in `src/_data/site.json` with a real Web3Forms access key, and lock the domain to `advegen.com` in the Web3Forms dashboard.
2. **Email.** `hello@advegen.com` is used across the site but is not provisioned yet. Create the mailbox (or change `site.email`).
3. **Domain.** Add a `CNAME` file containing `advegen.com`, set `PATH_PREFIX=/` and `SITE_URL=https://advegen.com`, then enable Enforce HTTPS.
4. **CMS.** Deploy a small OAuth proxy and set `base_url` in `src/admin/config.yml`.
5. **Analytics.** If used, set `analytics.enabled` and `analytics.src`, then add the provider to the CSP in `src/_includes/partials/head.njk`.
6. **Logo.** The Brand Kit supplies raster only. Request the official SVG before any large-format use.

The full launch checklist, including what is already done, is in the [improvement audit](docs/design/improvement-audit.md).

## Editing content

Content lives in Markdown with front matter. Projects, partners, resources and brand notes are editable through `/admin` once the OAuth proxy is configured, or directly in Git.

## Fonts

League Spartan and Manrope are self-hosted under the SIL Open Font License 1.1. The licence text is in `src/assets/fonts/OFL.txt`.

## Licence

Site code and content © Advegen. The repository is public for transparency and deployment; it is not an open-source grant. The existing `LICENSE` file in this repository is the project's own and should be reviewed before redistribution.
