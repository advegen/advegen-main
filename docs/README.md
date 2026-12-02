# Advegen website documentation

Per-page documentation for the built site. Every page has a UX spec (`docs/ux/`) and a page doc (`docs/pages/`), kept beside the code so implementation and intent stay in sync.

| # | Page | Route | UX spec | Page doc |
|---|---|---|---|---|
| 01 | Home | `/` | [ux](ux/01-home.md) | [page](pages/01-home.md) |
| 02 | Services | `/services/` | [ux](ux/02-services.md) | [page](pages/02-services.md) |
| 03 | Work | `/work/` | [ux](ux/03-work.md) | [page](pages/03-work.md) |
| 04 | Contact | `/contact/` | [ux](ux/04-contact.md) | [page](pages/04-contact.md) |
| 05 | About | `/about/` | [ux](ux/05-about.md) | [page](pages/05-about.md) |
| 06 | Project detail | `/work/<slug>/` | [ux](ux/06-project-detail.md) | [page](pages/06-project-detail.md) |
| 07 | Muhammad Ali | `/muhammad-ali/` | [ux](ux/07-muhammad-ali.md) | [page](pages/07-muhammad-ali.md) |
| 08 | Abdul Hadi | `/abdul-hadi/` | [ux](ux/08-abdul-hadi.md) | [page](pages/08-abdul-hadi.md) |
| 09 | Legal | `/privacy/`, `/terms/` | [ux](ux/09-legal.md) | [page](pages/09-legal.md) |
| 10 | System surfaces | `/admin/`, `/404`, `/thanks`, `/ali-nisar/`, sitemap, robots, llms | [ux](ux/10-system-pages.md) | [page](pages/10-system-pages.md) |

Architecture decisions are recorded in [`adr/`](adr/). The UI system is documented in [`design/ui-spec-integration.md`](design/ui-spec-integration.md); the Start Screen decision is [ADR-0008](adr/0008-start-screen-ui.md), amended for the editorial cover by [ADR-0009](adr/0009-editorial-cover-home.md). The prioritised gap analysis lives in [`design/improvement-audit.md`](design/improvement-audit.md), the link and focus audit in [`design/navigation-audit.md`](design/navigation-audit.md), the delivery plan in [`design/enhancement-plan-2026-12.md`](design/enhancement-plan-2026-12.md), and the interaction/motion roadmap — Index vs Start, the services tree, the orb and 3D — in [`design/interaction-and-motion-analysis.md`](design/interaction-and-motion-analysis.md).

## Visual reference

[Full screenshot gallery](screenshots/README.md) — every page captured from the production build at 1440px, plus 390px mobile captures and dark-theme variants.

| Surface | Light | Dark | Mobile |
|---|---|---|---|
| Start Screen | [home.png](screenshots/home.png) | [home-dark.png](screenshots/home-dark.png) | [home-mobile.png](screenshots/home-mobile.png) · [dark](screenshots/home-mobile-dark.png) |
| All pages | [all-pages.png](screenshots/all-pages.png) | — | [all-pages-mobile.png](screenshots/all-pages-mobile.png) |
| Start menu | [start-menu.png](screenshots/start-menu.png) | [start-menu-dark.png](screenshots/start-menu-dark.png) | [start-menu-mobile.png](screenshots/start-menu-mobile.png) · [dark](screenshots/start-menu-mobile-dark.png) |
| Index drawer | [drawer.png](screenshots/drawer.png) | [drawer-dark.png](screenshots/drawer-dark.png) | [drawer-mobile.png](screenshots/drawer-mobile.png) |
| Services | [services.png](screenshots/services.png) | — | [services-mobile.png](screenshots/services-mobile.png) |
| Services tree | [services-tree.png](screenshots/services-tree.png) | [services-tree-dark.png](screenshots/services-tree-dark.png) | [services-tree-mobile.png](screenshots/services-tree-mobile.png) |
| Contact | [contact.png](screenshots/contact.png) | [contact-dark.png](screenshots/contact-dark.png) | — |

## Navigation model

Two dialogs, one shared controller:

- **Index** (`partials/index-drawer.njk`, fallback `/index/`) — the site's own routes, stepped `01`–`05`, with the exact current page marked `aria-current="page"` and the parent section on detail routes marked `aria-current="true"`. The drawer footer links to `/index/` (marked when current) and the secondary pages. The top-bar and tape controls are real links to `/index/`; JavaScript upgrades them to the dialog, so navigation survives a missing script or a browser without `showModal`.
- **Start** (`partials/start-menu.njk`) — the Advegen ecosystem beyond the site: Projects, Muhammad Ali's portfolio, the Advegen playbook, Partners, Brands we want to work with, Brands enhanced by Advegen, and Brandvegen. Rows carry a status chip; destinations that do not exist yet are rendered as non-interactive `In build` rows rather than dead links.
- Both are native `<dialog>` elements opened by `data-index-open` / `data-start-open`, closed by `data-index-close` / `data-start-close`, Escape or a backdrop click. A footer link in each switches to the other. The controller in `assets/ts/main.ts` keeps the scroll lock, Tab wrap, opener-aware focus return and custom cursor placement consistent, and closes restored dialogs after a back/forward-cache visit. Without JavaScript the Start trigger is hidden while the Index link navigates to `/index/`; inner routes also render the no-JS in-flow nav, and the home cover keeps its visible link row.

## Theming

- Light and dark are both first-class. Dark is derived only from the Brand Kit's deep purple, charcoal, lilac and mist; no new hues.
- The choice follows `prefers-color-scheme` until the visitor toggles it; the override persists in `localStorage["advegen-theme"]`.
- `theme.js` runs from the head as an external file, so the CSP still forbids inline scripts and there is no flash of the wrong theme.
- The brand mark swaps to the reverse (white) logo in dark. Semantic tokens (`--surface`, `--text`, `--heading`, `--accent-ink`, `--btn-*`) keep every component theme-neutral.
- Without JavaScript the site honours the system preference and hides the toggle.

## Interaction layer

- **Page transitions.** `@view-transition { navigation: auto }` cross-fades the document at the MPA boundary, with a short directional rise. Disabled under reduced motion.
- **Scroll reveals.** `main > .section > .container` rises in as it enters the viewport using CSS scroll-driven animations (`animation-timeline: view()`, `cover 0% → cover 14%`), inside `@supports`. No observer, no layout thrash.
- **Press states.** Buttons, index triggers, the theme toggle and the ticker toggle depress by 1px on `:active` on hover-capable devices.
- **Custom pointer.** Fine-pointer only. A 30px hairline ring, a 4px dot and a contextual label follow the pointer with a rAF lerp on `transform` only. It grows and tints over targets that carry `data-cursor-label`, fills on press, and expands during navigation. It is re-parented into an open dialog so it renders above the top layer. `pointer: coarse` devices never load it; reduced motion snaps it to the pointer with no interpolation.
- **No-JS gates.** `.has-js` and `data-*` hooks hide menu triggers and the pointer when scripts are absent; the noscript nav and system theme remain.

## UI system

- [UI specification integration map](design/ui-spec-integration.md) — how every section of UI spec v1.0 is implemented.
- [Navigation audit](design/navigation-audit.md) — every internal link, hash, focus path and fallback, with the defects fixed and the open content decisions.
- [Enhancement plan](design/enhancement-plan-2026-12.md) — launch readiness, proof, service pages, orb, 3D, quality and documentation, with acceptance criteria and decisions needed.
- [Improvement audit](design/improvement-audit.md) — what was fixed in this pass and the prioritised open roadmap.
- [ADR-0008](adr/0008-start-screen-ui.md) — start-screen architecture and flat structural UI.
- [ADR-0009](adr/0009-editorial-cover-home.md) — editorial cover home and the on-demand index.
- Home uses `layouts/start.njk` with the cover and closed-by-default index; every other route uses `layouts/base.njk` with the 56px top bar. Both layouts mount the shared Index drawer and Start menu, so the navigation model is identical on every route.
- Absolute URLs come from `SITE_URL` (`src/_data/siteUrl.js`). The Pages workflow sets it to the project URL; production sets it to `https://advegen.com`.

## Operations

- [Repositories](operations/repositories.md) — every Advegen repository, its role and which copy is authoritative.
- [Backup, restore and deployment](operations/backup.md) — release snapshots, private mirrors, workflow scope and the Pages checklist.

## Rules that apply to every page

- Brand values come only from the Brand Kit; `npm run check:brand` fails the build on a banned value.
- No invented proof: no client names, logos, metrics, testimonials or awards without evidence and permission.
- Meta-only CSP: no inline `style=` and no inline scripts except JSON-LD.
- One H1 per page; heading levels never skip; every interactive element is keyboard reachable.
- Only Muhammad Ali is the founder. Abdul Hadi is a contract contributor, on a deliberately short page.
