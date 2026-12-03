# Advegen website documentation

Documentation for the current site. Intent and implementation notes for each public page live in [`pages/`](pages/), beside the code.

## Pages

| # | Page | Route | Doc |
|---|---|---|---|
| 01 | Home | `/` | [01-home.md](pages/01-home.md) |
| 02 | Meet Advegen | `/meet-advegen/` | [02-meet-advegen.md](pages/02-meet-advegen.md) |
| 03 | Meet the team | `/team/` | [03-team.md](pages/03-team.md) |
| 04 | Services | `/services/` | [04-services.md](pages/04-services.md) |
| 05 | Work | `/work/` | [05-work.md](pages/05-work.md) |
| 06 | Brandvegen | `/brandvegen/` | [06-brandvegen.md](pages/06-brandvegen.md) |
| 07 | Contact | `/contact/` | [07-contact.md](pages/07-contact.md) |
| 08 | Legal | `/privacy/`, `/terms/` | [08-legal.md](pages/08-legal.md) |
| 09 | System surfaces | redirects, thanks, 404, admin, sitemap, robots, llms, manifest | [09-system-pages.md](pages/09-system-pages.md) |

## Design and operations

- [UI specification map](design/ui-spec-integration.md): how the visual system is implemented.
- [Navigation audit](design/navigation-audit.md): links, hashes, focus paths and fallbacks.
- [Improvement audit](design/improvement-audit.md): what changed and the open roadmap.
- [Enhancement plan](design/enhancement-plan-2026-12.md): launch readiness, the orb and 3D roadmap.
- [Interaction and motion analysis](design/interaction-and-motion-analysis.md): the motion layer and its history.
- [Repositories](operations/repositories.md): every Advegen repository and the deploy flow.
- [Backup, restore and deployment](operations/backup.md): mirrors, snapshots and Pages setup.
- [ADR-0008](adr/0008-start-screen-ui.md) and [ADR-0009](adr/0009-editorial-cover-home.md).

## Visual reference

[Full screenshot gallery](screenshots/README.md).

## Navigation model

- **Three-line menu** (`partials/site-menu.njk`): a native `<details>` dropdown listing every public page. It is grouped into Pages and More, marks the current page, and adds a short note per link plus email and phone. It works with no JavaScript; scripts add Escape, outside-press, one-open-at-a-time and close-on-link behaviour.
- **Start menu** (`partials/start-menu.njk`): a native `<dialog>` styled as a compact Windows 98 popover. A title bar, close control and deep rail frame three groups: Studio, Projects and More. Every row has a glyph, a label, a one-line note and a status chip. It is shown only under `.has-js`; without JavaScript the three-line menu carries navigation.
- **Focus handling**: Escape closes either menu and returns focus to its trigger. The Start dialog wraps Tab. Restored pages close anything left open after a back/forward-cache visit.
- **Home cover**: the start layout adds a visible row of links (Meet Advegen, Meet the team, Work, Brandvegen) so the first page is never a dead end.

## Theming

- Light and dark are both first-class. Dark derives only from the Brand Kit palette.
- The choice follows `prefers-color-scheme` until the visitor toggles it; the override persists in `localStorage["advegen-theme"]`.
- `theme.js` runs from the head as an external file, so the CSP forbids inline scripts and there is no flash.
- Without JavaScript the site honours the system preference and hides the toggle.

## Interaction layer

- Page transitions, scroll-driven section reveals, press states and short open/close motion on both menus. The pointer is the native one.
- The scrollbar is styled with the brand hairline and thumb, and `scrollbar-gutter: stable` keeps it from appearing and disappearing between pages.
- All motion is disabled under `prefers-reduced-motion` and without JavaScript. Browsers without `animation-timeline` get a small IntersectionObserver reveal instead.
- `.has-js` gates the Start menu and motion; the three-line menu and `<noscript>` nav remain.

## Deep audit

[Deep audit and fix plan](audit/2026-12-03-deep-audit.md): 25 findings across speed, SEO, design, UI/UX, front end and backend, with a P0-P3 plan and the fixes applied.

## Rules that apply to every page

- Brand values come only from the Brand Kit; `npm run check:brand` fails on a banned value or an em dash.
- No invented proof: no client names, logos, metrics, testimonials or awards without evidence and permission.
- Meta-only CSP: no inline `style=` and no inline scripts except JSON-LD.
- One H1 per page; heading levels never skip; every interactive element is keyboard reachable.
- Only Muhammad Ali is the founder. Abdul Hadi is a contract contributor.
