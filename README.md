# Advegen Website

**Strategy-led branding, built as a deliberately small static site.**

[Live site](https://advegen.github.io/advegen-main/) · [Screenshot gallery](docs/screenshots/README.md) · [Documentation](docs/README.md)

Nine routes. Zero frameworks. One brand guard that fails the build if a gradient or an em dash sneaks in. The site is hand-built HTML, CSS and TypeScript, generated with Eleventy and deployed to GitHub Pages.

The interface follows the flat Advegen visual language: 1px hairlines, `0px` radii, solid brand purple `#43225E`, and no gradients, shadows or glow. Two navigation layers sit on every page: a **three-line menu** that lists the site's own pages, and a **Start menu** in the spirit of Windows 98 that opens the studio, its projects and the working relationships around it. Light and dark themes are both first-class.

## On a phone

The same layout, not a stripped copy. Tap targets, safe-area insets, a wrapping service index and a ticker pause control all hold from 320px up.

| Home | Services | Team | Contact |
|:--:|:--:|:--:|:--:|
| <img src="docs/screenshots/home-mobile.png" width="150" alt="Advegen home on a phone"> | <img src="docs/screenshots/services-mobile.png" width="150" alt="Advegen services on a phone"> | <img src="docs/screenshots/team-mobile.png" width="150" alt="Advegen team page on a phone"> | <img src="docs/screenshots/contact-mobile.png" width="150" alt="Advegen contact page on a phone"> |

## On a desk

| Home | Dark theme | Three-line menu | Start menu |
|:--:|:--:|:--:|:--:|
| <img src="docs/screenshots/home.png" width="260" alt="Advegen home page"> | <img src="docs/screenshots/home-dark.png" width="260" alt="Advegen home in dark theme"> | <img src="docs/screenshots/menu.png" width="260" alt="Advegen three-line site menu"> | <img src="docs/screenshots/start-menu.png" width="260" alt="Advegen Start menu"> |

[Full screenshot gallery](docs/screenshots/README.md).

## The 60-second tour

- **What it is.** A strategy-led branding and consulting studio in Pakistan, working remotely in 2026.
- **Who runs it.** Muhammad Ali founded Advegen. Tooba Sheikh manages the team and leads SEO. Abdul Hadi is a contract content strategist, and Arsal Haider Jaffri and Saad are co-founders in the honorable mentions.
- **What it sells.** Branding, brand visibility, brand management and brand marketing, with a separate content marketing map and strategy underneath all four.
- **How it is built.** Eleventy 3, hand-written CSS in cascade layers, TypeScript strict, Lightning CSS, self-hosted variable fonts, no client framework.
- **How it ships.** GitHub Actions builds `_site` and publishes it to Pages from a SHA-1 mirror.
- **How it stays honest.** Every fact comes from the Advegen Logo, the Brand Kit 2026 and the Company Profile. No invented clients, metrics or testimonials.

## House rules

| Rule | Why it exists |
|---|---|
| `0px` radius, 1px hairlines | The flat brand language, enforced by `npm run check:brand` |
| Brand purple `#43225E` | Pulled from the Brand Kit 2026, not eyeballed |
| No gradients, shadows or glow | Depth is an offset hairline, never a blur |
| No em dashes | The brand guard fails the build if one appears in `src/` |
| No framework | HTML, CSS and TypeScript only |
| Data with provenance | Only the Logo, Brand Kit 2026 and Company Profile |
| Public repositories | Transparency and deployment, not an open-source grant |
| Free third-party forms | Web3Forms, with a WhatsApp fallback when no key is set |

## What is on the site

| # | Route | What it does |
|---|---|---|
| 01 | `/` | The offer at a glance: the headline, the four service pillars and the way in. |
| 02 | `/meet-advegen/` | Who Advegen is, how it thinks, its standards and the research framework. |
| 03 | `/team/` | The lineup: Muhammad Ali (founder), Tooba Sheikh (team manager) and Abdul Hadi (content strategist, contract), plus two co-founders in the honorable mentions. |
| 04 | `/services/` | Branding, brand visibility, brand management and brand marketing, plus a separate content marketing map. |
| 05 | `/work/` | Emplowise and Brandvegen in progress, the AWS Community Day project behind them, and an open place for the next project. |
| 06 | `/brandvegen/` | The cohort for people who want to become brand managers, strategists or marketers. |
| 07 | `/contact/` | Start a project, ask a question or register interest in Brandvegen. |
| 08 | `/privacy/`, `/terms/` | The legal surfaces. |

Old routes (`/about/`, `/muhammad-ali/`, `/abdul-hadi/`, `/ali-nisar/`, `/index/`, `/work/<slug>/`) render a meta-refresh redirect to the nearest current page and carry `noindex, follow`.

## Who runs it

| Person | Role | Note |
|---|---|---|
| Muhammad Ali | Founder | Sets strategy, positioning and the editorial system. |
| Tooba Sheikh | Team Manager | Manages the team and leads SEO. [LinkedIn](https://www.linkedin.com/in/toobasheikh-seo/). |
| Abdul Hadi | Content Strategist (Contract) | Co-founder of Emplowise. Leads teams across management and handles communication and documentation. [LinkedIn](https://www.linkedin.com/in/abdulhadi-lakhpatwala/). |
| Arsal Haider Jaffri | Co-Founder | Honorable mention. |
| Saad | Co-Founder | Honorable mention. |

<details>
<summary><strong>Navigation and interaction</strong></summary>

- **Three-line menu** (`partials/site-menu.njk`): a native `<details>` dropdown, so it works with no JavaScript at all. It lists every public page in two groups, marks the current page, and adds a short note, the studio email and the phone number. It closes on Escape, on an outside pointer press and when a link is chosen.
- **Start menu** (`partials/start-menu.njk`): a native `<dialog>` styled as a compact Windows 98 popover, anchored bottom right, with a title bar, a deep-purple rail and three groups: Studio, Projects and More. Each row has a flat inline icon, a label, a one-line note and an honest status chip. It is hidden without JavaScript; the three-line menu remains.
- **Home cover**: the mark leads, centred on a solid deep band, then the headline, the lede and two actions. Site navigation lives in the top tape's three-line index and in the Start menu, so the cover does not repeat it.
- **Shared focus handling**: Escape returns focus to the trigger, the Start dialog wraps Tab, and restored pages close anything left open after a back/forward-cache visit.

</details>

<details>
<summary><strong>Highlights</strong></summary>

- **Light and dark themes.** System-aware on first visit, persistent after a deliberate toggle, with an adaptive brand mark. No flash, no inline scripts.
- **Flat by construction.** `0px` radius, 1px hairlines, solid bevels and brand tokens. No gradients, shadows or glow.
- **No em dashes.** The brand guard fails the build if an em dash appears in the source.
- **Research with provenance.** `/meet-advegen/#research` publishes framework counts drawn from Advegen's own Company Profile and Method documents. They are labelled as framework counts, not market statistics.
- **Honest work page.** Emplowise is described as a product project in progress. No invented client names, metrics or testimonials.
- **Accessible by construction.** Skip links, visible focus, reduced-motion handling, keyboard-operable menus, live form validation and a no-JS navigation fallback. A full axe pass reports no violations on any public route.
- **Native pointer.** No custom cursor layer: the operating system pointer is never hidden. A 420 ms square click ink confirms a press on links and buttons, fires on tap too, and turns off under reduced motion.
- **One boot moment.** The home route opens with a flat, one-second lockup: hairline, mark reveal, wordmark. It runs once per tab session, skips on reload, on `?noboot`, and under reduced motion, and the overlay never blocks input.
- **Branding notes on arrival.** Home, Meet Advegen and Contact carry one researched branding note at the top, chosen per page load. Without JavaScript the first note stays.
- **Flat brand map.** Services opens with a hairline diamond: four pillars around one centre, with content marketing placed outside it. The depth is an offset 1px edge, not a shadow.
- **Minimal footer.** One band with the mark, the five key pages, the documentation link, privacy and terms. No second navigation block.
- **Stable scrollbar.** A styled, always-reserved scrollbar keeps the home screen and inner pages at the same content width.
- **Per-page sharing.** Every public route has its own 1200x630 Open Graph card, plus `og:image:alt`.
- **Small screens first.** The layout holds at 320px without horizontal scroll, with touch targets at 28px or more, safe-area insets and no overlapping ticker controls.

</details>

<details>
<summary><strong>Stack</strong></summary>

| Layer | Choice |
|---|---|
| Generator | Eleventy 3 (Nunjucks, ESM config) |
| Styling | Hand-written CSS, cascade layers, self-hosted variable fonts |
| Theming | Semantic design tokens, `prefers-color-scheme`, persistent toggle |
| Behaviour | TypeScript (strict), bundled with esbuild |
| CSS build | Lightning CSS (bundle + minify) |
| Hosting | GitHub Pages via Actions |
| Forms | Web3Forms (free tier) |
| CMS | Decap CMS, local or opt-in via `CMS_ENABLED` (needs an OAuth proxy) |

No client framework, no Tailwind, no animation library.

</details>

<details>
<summary><strong>Local development</strong></summary>

```bash
npm install
npm run build     # clean, render Eleventy, bundle CSS and TS
npm start         # build, then serve and watch
```

Node 20+ required (CI uses 22).

</details>

<details>
<summary><strong>Scripts</strong></summary>

| Script | What it does |
|---|---|
| `npm run build` | Clean, render Eleventy, bundle CSS and TS |
| `npm run build:site` | Eleventy only |
| `npm run build:assets` | CSS and TS only |
| `npm run build:og` | Regenerate the nine Open Graph cards (needs Chrome) |
| `npm run check:brand` | Fails if a banned brand value or an em dash appears in `src/` |
| `npm run check:html` | `html-validate` over `_site` |
| `npm run check` | Brand guard, build, HTML validation |
| `npm run verify:mirror` | Prove a SHA-1 mirror matches the SHA-256 source |
| `npx tsc --noEmit` | Type check the TypeScript sources |

</details>

<details>
<summary><strong>Structure</strong></summary>

```
src/
  _data/site.json          studio facts, navigation, three-line menu, Start menu, team, docs link, form
  _data/tidbits.json       the branding notes shown in the top ribbon
  _data/work.json          ongoing and previous projects
  _data/research.json      research framework counts
  _data/redirects.json     old route to current route map
  _data/siteUrl.js         absolute URL for canonicals, sitemap and schema (SITE_URL)
  _data/pathPrefix.js      path-aware prefix for the manifest and asset links
  _data/services.json      the four service pillars, the separate content map and process
  _includes/layouts/       start (home), base (inner pages), legal
  _includes/partials/      head, header, footer, icons, boot, tidbit, three-line menu, Start menu, theme toggle, brand mark
  assets/css/              tokens, fonts, base, layout, components, frame, pages, vision
  assets/ts/               main, contact form, theme bootstrapper
  assets/fonts/            League Spartan + Manrope (OFL 1.1)
  assets/img/              logo, favicons, OG image, manifest icon
  admin/                   Decap CMS
  redirect.njk             generated redirect pages for old routes
  manifest.njk             processed web app manifest (path-aware start_url/scope)
  robots.njk               processed robots.txt
docs/
  README.md                documentation index
  pages/                   per-page intent and implementation notes
  design/                  UI map, navigation audit, improvement audit, roadmap
  adr/                     architecture decision records
scripts/                   asset pipeline and brand guard
```

</details>

<details>
<summary><strong>Layout system</strong></summary>

- **Start layout** (`layouts/start.njk`, home only): a `100dvh` grid with a left rail, top and bottom tapes and an editorial cover. The rail carries a static brand mark and a vertical studio line. The tapes carry the philosophy ticker, the theme toggle, Start and the three-line menu. Below 768px it becomes a scrolling mobile bar.
- **Base layout** (`layouts/base.njk`, inner routes): a 56px top bar with the brand mark, the centred page label (`pageIndex`), the theme toggle, Start, the three-line menu and the CTA, plus a `<noscript>` navigation row.
- **Three-line menu** (`partials/site-menu.njk`): native `<details>`. JavaScript adds Escape, outside-press and one-open-at-a-time behaviour only.
- **Start menu** (`partials/start-menu.njk`): native `<dialog>` with a title bar, close control, deep rail, grouped rows and status chips. Shown only under `.has-js`.
- **Theming** (`assets/ts/theme.ts`, `tokens.css`): semantic tokens, `:root[data-theme="dark"]`, system preference fallback and a head-loaded external script so the CSP stays inline-free.
- **Motion and pointer** (`assets/css/vision.css`, `assets/css/components.css`, `assets/ts/main.ts`): scroll-driven section reveals and a square click ink on links and buttons that fires on tap and turns off under reduced motion. No custom cursor.
- **Cascade layers**: `reset, base, layout, components, frame, pages, vision`.

</details>

<details>
<summary><strong>Documentation</strong></summary>

- [Documentation index](docs/README.md): the current per-page docs and design references.
- [Navigation audit](docs/design/navigation-audit.md): every link, hash, focus path and fallback.
- [UI specification map](docs/design/ui-spec-integration.md): how the visual system is implemented.
- [Improvement audit](docs/design/improvement-audit.md): what changed and what remains.
- [Enhancement plan](docs/design/enhancement-plan-2026-12.md): launch readiness, the orb and 3D roadmap.
- [Repository map](docs/operations/repositories.md): every Advegen repository and the deploy flow.
- [Backup, restore and deployment](docs/operations/backup.md): private mirrors, release snapshots and Pages setup.
- [ADR-0008: Start-screen UI](docs/adr/0008-start-screen-ui.md) · [ADR-0009: Editorial cover home](docs/adr/0009-editorial-cover-home.md)

The December 2026 deep audit lists every defect found after the first pass, the evidence, and what this build fixed: [docs/audit/2026-12-03-deep-audit.md](docs/audit/2026-12-03-deep-audit.md).

</details>

## Deployment

**Live preview:** <https://advegen.github.io/advegen-main/>

The site deploys from the SHA-1 mirror `advegen/advegen-main`; the GitHub Actions runner cannot check out the SHA-256 source repository. `deploy.yml` builds `_site` and publishes it to Pages, while `ci.yml` runs the brand guard, type check, build and HTML validation in the same mirror.

The build uses a path prefix while the site is on the project URL. `SITE_URL` supplies the absolute origin for canonicals, Open Graph, the sitemap, robots and JSON-LD.

| Variable | Project URL | Custom domain |
|---|---|---|
| `PATH_PREFIX` | `/advegen-main/` | `/` |
| `SITE_URL` | `https://advegen.github.io/advegen-main` | `https://advegen.com` |

Set `WEB3FORMS_ACCESS_KEY` as a repository secret in the deploy mirror to switch the contact form on. Without it, the contact page shows WhatsApp and phone instead of a form that cannot submit. `/admin` is only published when `CMS_ENABLED=true`; it commits to the source repository while Pages builds from the mirror, so the CMS remains a local editing tool until the mirror is automated.

Then add `CNAME` and enable **Enforce HTTPS**.

<details>
<summary><strong>Backups</strong></summary>

- Private mirrors: `advegen/advegen-main-backup` and `advegen/advegen-main-shadow`.
- Public mirrors: `advegen/advegen-main` (site) and `advegen/advegen-documentation` (docs).
- Release snapshots: a full-ref Git bundle plus source and build zips with SHA-256 checksums.

</details>

<details>
<summary><strong>Before going live</strong></summary>

1. **Form key.** Add a `WEB3FORMS_ACCESS_KEY` repository secret, or replace the placeholder in `src/_data/site.json`. Until a key exists, the form is replaced by direct WhatsApp and phone links.
2. **Email.** `hello@advegen.com` is not provisioned yet. While `site.emailIsPlaceholder` is `true`, no template prints or links it; WhatsApp and phone carry the contact path. Set it to `false` once the mailbox exists.
3. **Domain.** Add a `CNAME` file containing `advegen.com`, set `PATH_PREFIX=/` and `SITE_URL=https://advegen.com`, then enable Enforce HTTPS.
4. **CMS.** Deploy a small OAuth proxy and set `base_url` in `src/admin/config.yml`.
5. **Analytics.** If used, set `analytics.enabled` and `analytics.src`, then add the provider to the CSP.
6. **Logo.** The Brand Kit supplies raster only. Request the official SVG before large-format use.

</details>

<details>
<summary><strong>Editing content</strong></summary>

Projects and research counts are edited directly in `src/_data/work.json` and `src/_data/research.json`. `/admin` is a local tool by default: it writes to the SHA-256 source repository, while Pages deploys from the SHA-1 mirror. Page copy lives in the Nunjucks sources under `src/`.

</details>

## Fonts and licence

League Spartan and Manrope are self-hosted under the SIL Open Font License 1.1. The licence text is in `src/assets/fonts/OFL.txt`.

Site code and content © Advegen. The repository is public for transparency and deployment; it is not an open-source grant. The existing `LICENSE` file is the project's own and should be reviewed before redistribution.
