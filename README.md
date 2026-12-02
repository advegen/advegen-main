# Advegen — Website

The Advegen studio site: a strategy-led branding and consulting practice. Static HTML generated with Eleventy, styled with hand-written CSS from the Brand Kit, deployed to GitHub Pages.

The interface follows **Advegen — Master UI Specification v1.0**: a full-viewport Start Screen on the home route, a flat editorial grid of 1px hairlines and `0px` radii, and a two-tier navigation model. **Index** navigates the site's own routes; **Start** opens the wider Advegen ecosystem — projects, Muhammad Ali's portfolio, the playbook, partners, target and delivered brands, and Brandvegen. The home route leads with an editorial cover and an index that opens on demand. Light and dark themes are both first-class, with a persistent toggle that follows the system preference by default.

The visual language stays flat — no gradients, shadows, glow or stock imagery. Motion is structural rather than decorative: cross-document page transitions, scroll-driven section reveals, a custom pointer state machine on fine-pointer devices, and native `<dialog>` menus that share a real focus trap and deep-link to each other. Everything degrades to a still, keyboard-operable page under `prefers-reduced-motion` and without JavaScript.

## Screenshots

| Start Screen | Dark theme | Start menu | Index drawer |
|:--:|:--:|:--:|:--:|
| <img src="docs/screenshots/home.png" width="260" alt="Advegen Start Screen"> | <img src="docs/screenshots/home-dark.png" width="260" alt="Advegen Start Screen in dark theme"> | <img src="docs/screenshots/start-menu.png" width="260" alt="Advegen Start menu"> | <img src="docs/screenshots/drawer.png" width="260" alt="Advegen index drawer"> |

[Full screenshot gallery](docs/screenshots/README.md) — every page at 1440px, dark variants, and 390px mobile captures of the Start Screen, Start menu, drawer, services and home.

## Highlights

- **Light and dark themes.** System-aware on first visit, persistent after a deliberate toggle, with an adaptive light/reverse brand mark. No flash, no inline scripts.
- **Two-tier navigation.** `Index` steps through the site's own routes; `Start` opens the Advegen ecosystem (projects, Muhammad Ali, the playbook, partners, target/delivered brands, Brandvegen). Both are native dialogs with a shared focus trap, focus return and a switch link. Index is a real link to `/index/` first and a dialog second, so it still works without JavaScript or `<dialog>` support; the home cover also carries a visible About / Work / Contact / All pages row, and `/index/` lists every page including project details.
- **Editorial cover home.** Real-text headline, a deep-purple brand panel, a five-pillar service index, and a stepped index drawer that stays closed until asked for.
- **A services hierarchy, not a flat list.** `/services/` draws Branding as the purview with brand strategy, brand voice, SEO, AEO & GEO and content strategy as its branches, then gives Content and Omnichannel their own rooted trees. Native `<details open>` keeps it crawlable and keyboard-operable.
- **Omnichannel, named properly.** Branding, SEO, AEO & GEO, Content and Omnichannel Marketing, with strategy as the layer underneath.
- **A structural motion layer.** Cross-document View Transitions, scroll-driven section reveals, and a two-state custom pointer (ring + dot + label) that reacts to hover, press and navigation — fine-pointer only, instant under reduced motion.
- **Built for small screens.** 18px service titles, 16px body copy, 48px tapes and 40px touch targets at 390px; the layout holds at 320px without horizontal scroll. Safe-area insets respect notched devices; a web app manifest makes the site installable.
- **Founder and contributor pages.** `/muhammad-ali/` is a standalone portfolio; `/abdul-hadi/` is a deliberately short contributor page. The old `/ali-nisar/` route redirects with `noindex`.
- **Accessible by construction.** Skip links, visible focus, reduced-motion handling, keyboard-operable dialogs with a true Tab wrap and focus return, live form validation, and a no-JS navigation fallback.
- **A real gap analysis.** See [docs/design/improvement-audit.md](docs/design/improvement-audit.md) for what is fixed and what remains before launch, and [docs/design/interaction-and-motion-analysis.md](docs/design/interaction-and-motion-analysis.md) for the motion roadmap (services tree, orb, 3D).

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

No client framework. No Tailwind. No animation library. The motion layer is hand-written CSS plus roughly 7KB of TypeScript, so first paint stays cheap and nothing ships that the browser cannot already do.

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
  _data/site.json          studio facts, navigation, stairs, form config, Start entries
  _data/siteUrl.js         absolute URL for canonicals, sitemap and schema (SITE_URL)
  _data/pathPrefix.js      path-aware prefix for the manifest and asset links
  _data/services.json      the five service pillars + process
  _includes/layouts/       start (home), base (inner pages), legal
  _includes/partials/      head, top bar, footer, CTA, index drawer, Start menu, theme toggle, brand mark
  assets/css/              tokens, fonts, base, layout, components, frame, pages
  assets/ts/               main, contact form, theme bootstrapper
  assets/fonts/            League Spartan + Manrope (OFL 1.1)
  assets/img/              logo, favicons, OG image, 192px manifest icon
  content/                 projects, partners, resources, brands
  admin/                   Decap CMS
  all-pages.njk            the /index/ page: every route in one list
  manifest.njk             processed web app manifest (path-aware start_url/scope)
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

- **Start Screen** (`layouts/start.njk`, home only): `100dvh` grid with a 64px left rail, 48px top and bottom tapes and an editorial cover — kicker/place rule, real-text headline, one lede, two actions, a deep-purple reverse-logo panel and a five-pillar service index. The top tape carries `START 07` and `INDEX 05`, and the rail logo doubles as a Start trigger. Collapses to a scrolling 56px mobile bar, auto-height top tape and 48px bottom tape below 768px; the service index becomes a single column.
- **Top bar** (`layouts/base.njk`, all inner routes): 56px bar with brand mark, centred page index label (`pageIndex` front matter), theme toggle, `Start`, `Index` and CTA.
- **Index drawer** (`partials/index-drawer.njk`): native `<dialog>`, shared by every route, deep-purple ground, stepped numbering of the site's own routes, current-page and current-section marks, **All pages** fallback, real focus trap, Escape and scroll lock. A footer link switches to Start.
- **Start menu** (`partials/start-menu.njk`): native `<dialog>`, full-screen two-column panel. The left column carries the reverse mark, philosophy and note; the right lists the Advegen ecosystem from `site.startMenu` — Projects, Muhammad Ali, the playbook, Partners, Brands we want to work with, Brands enhanced by Advegen and Brandvegen — each with a status chip (`Live` or `In build`) and the pending rows rendered non-interactive so the menu stays honest. A footer link switches back to Index.
- **Theming** (`assets/ts/theme.ts`, `tokens.css`): semantic tokens, `:root[data-theme="dark"]`, system preference fallback, `color-scheme`, and a head-loaded external script so the CSP stays inline-free.
- **Motion and pointer** (`assets/css/components.css`, `assets/ts/main.ts`): View Transitions at the document boundary, scroll-driven `.section > .container` reveals via `animation-timeline: view()`, press states, and a custom cursor (ring, dot, contextual label) that lives on fine pointers and re-parents into an open dialog so it stays above the top layer. All of it is gated behind `prefers-reduced-motion` and pointer capability; without JavaScript the cursor never appears, the Index link still navigates to `/index/`, and every inner route keeps its in-flow no-JS nav.
- **Cascade layers**: `reset, base, layout, components, frame, pages`. `frame.css` owns the start screen, top bar, tapes, ticker, stairs, drawer and Start menu.

## Documentation

- [Documentation index](docs/README.md) — all UX specs and page docs.
- [UI specification integration map](docs/design/ui-spec-integration.md) — how each section of the UI spec is implemented, including deliberate deviations.
- [Interaction and motion analysis](docs/design/interaction-and-motion-analysis.md) — why the site read as static, the Index/Start model, the services tree and orb spec, native ports, performance budgets and a phased roadmap.
- [Navigation audit](docs/design/navigation-audit.md) — every link, hash, focus path and fallback, with the defects fixed and the open content decisions.
- [Enhancement plan](docs/design/enhancement-plan-2026-12.md) — launch readiness, proof, service pages, the orb, 3D and documentation, with acceptance criteria and open decisions.
- [Repository map](docs/operations/repositories.md) — every Advegen repository, its role, visibility and the deploy/backup flow.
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
