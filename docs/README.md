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

Architecture decisions are recorded in [`adr/`](adr/). The UI system is documented in [`design/ui-spec-integration.md`](design/ui-spec-integration.md); the Start Screen decision is [ADR-0008](adr/0008-start-screen-ui.md), amended for the editorial cover by [ADR-0009](adr/0009-editorial-cover-home.md). The prioritised gap analysis lives in [`design/improvement-audit.md`](design/improvement-audit.md).

## Visual reference

[Full screenshot gallery](screenshots/README.md) — every page captured from the production build at 1440px, plus 390px mobile captures and dark-theme variants.

| Surface | Light | Dark | Mobile |
|---|---|---|---|
| Start Screen | [home.png](screenshots/home.png) | [home-dark.png](screenshots/home-dark.png) | [home-mobile.png](screenshots/home-mobile.png) · [dark](screenshots/home-mobile-dark.png) |
| Index drawer | [drawer.png](screenshots/drawer.png) | [drawer-dark.png](screenshots/drawer-dark.png) | [drawer-mobile.png](screenshots/drawer-mobile.png) |
| Services | [services.png](screenshots/services.png) | — | [services-mobile.png](screenshots/services-mobile.png) |
| Contact | [contact.png](screenshots/contact.png) | [contact-dark.png](screenshots/contact-dark.png) | — |

## Theming

- Light and dark are both first-class. Dark is derived only from the Brand Kit's deep purple, charcoal, lilac and mist; no new hues.
- The choice follows `prefers-color-scheme` until the visitor toggles it; the override persists in `localStorage["advegen-theme"]`.
- `theme.js` runs from the head as an external file, so the CSP still forbids inline scripts and there is no flash of the wrong theme.
- The brand mark swaps to the reverse (white) logo in dark. Semantic tokens (`--surface`, `--text`, `--heading`, `--accent-ink`, `--btn-*`) keep every component theme-neutral.
- Without JavaScript the site honours the system preference and hides the toggle.

## UI system

- [UI specification integration map](design/ui-spec-integration.md) — how every section of UI spec v1.0 is implemented.
- [Improvement audit](design/improvement-audit.md) — what was fixed in this pass and the prioritised open roadmap.
- [ADR-0008](adr/0008-start-screen-ui.md) — start-screen architecture and flat structural UI.
- [ADR-0009](adr/0009-editorial-cover-home.md) — editorial cover home and the on-demand index.
- Home uses `layouts/start.njk` with the cover and closed-by-default index; every other route uses `layouts/base.njk` with the 56px top bar and shared index drawer.
- Absolute URLs come from `SITE_URL` (`src/_data/siteUrl.js`). The Pages workflow sets it to the project URL; production sets it to `https://advegen.com`.

## Operations

- [Backup, restore and deployment](operations/backup.md) — release snapshots, private mirrors, workflow scope and the Pages checklist.

## Rules that apply to every page

- Brand values come only from the Brand Kit; `npm run check:brand` fails the build on a banned value.
- No invented proof: no client names, logos, metrics, testimonials or awards without evidence and permission.
- Meta-only CSP: no inline `style=` and no inline scripts except JSON-LD.
- One H1 per page; heading levels never skip; every interactive element is keyboard reachable.
- Only Muhammad Ali is the founder. Abdul Hadi is a contract contributor, on a deliberately short page.
