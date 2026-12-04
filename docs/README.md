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
- [2026 brand kit adoption](design/brand-kit-2026-adoption.md): the finalized kit, the extracted artwork, sizing rules and the step-by-step rollout.
- [Navigation audit](design/navigation-audit.md): links, hashes, focus paths and fallbacks.
- [Improvement audit](design/improvement-audit.md): what changed and the open roadmap.
- [Enhancement plan](design/enhancement-plan-2026-12.md): launch readiness, the orb and 3D roadmap.
- [Interaction and motion analysis](design/interaction-and-motion-analysis.md): the motion layer and its history.
- [Logo bootup and crisp motion plan](design/bootup-and-motion-plan.md): the startup sequence and interaction recipes, implemented and refined.
- [Repositories](operations/repositories.md): every Advegen repository and the deploy flow.
- [Backup, restore and deployment](operations/backup.md): mirrors, snapshots and Pages setup.
- [ADR-0008](adr/0008-start-screen-ui.md), [ADR-0009](adr/0009-editorial-cover-home.md), [ADR-0010](adr/0010-icon-led-cover.md), [ADR-0011](adr/0011-movable-start-window.md) and [ADR-0012](adr/0012-scrollable-home-and-motion.md).

## Visual reference

[Full screenshot gallery](screenshots/README.md).

## Navigation model

- **Three-line menu** (`partials/site-menu.njk`): a native `<details>` that opens a full-screen index of the five key pages from `site.keyPages` (Home, Meet Advegen, Services, Work, Contact). Each row has a number, a large label, a note and a current-page mark; a footer carries Team, Brandvegen, legal, contact, WhatsApp and phone. It starts below the bar so the trigger stays usable, works with no JavaScript, and scripts add Escape, focus entry, a Tab trap, scroll lock and close-on-link behaviour.
- **Start menu** (`partials/start-menu.njk`): a native `<dialog>` styled as a compact Windows 98 window, docked to the bottom-right. A title bar, close control and deep rail frame three groups: Studio, Projects and More. Every row has a glyph, a label, a one-line note and a status chip. The list has its own styled scrollbar when the content exceeds the panel height. On desktop with a fine pointer the title bar drags the window, arrow keys move it, double-click snaps it back, and the position lasts for the tab; a `KHI HH:MM` Karachi clock sits in the title bar. It is shown only under `.has-js`; without JavaScript the three-line menu carries navigation.
- **Focus handling**: Escape closes either menu and returns focus to its trigger. The Start dialog and the full-screen index wrap Tab; the Start window's title-bar handle joins the Tab order only while it is draggable. Restored pages close anything left open after a back/forward-cache visit.
- **Home cover and index**: the first viewport is one reverse icon, one headline and one action on Deep Purple, with a `SCROLL` cue. Below it the sticky rail continues beside a four-service studio index, then the shared CTA band and footer. The cover adds no navigation of its own.

## Theming

- Light and dark are both first-class. Dark derives only from the Brand Kit palette.
- The choice follows `prefers-color-scheme` until the visitor toggles it; the override persists in `localStorage["advegen-theme"]`.
- `theme.js` runs from the head as an external file, so the CSP forbids inline scripts and there is no flash.
- Without JavaScript the site honours the system preference and hides the toggle.

## Interaction layer

- Scroll-driven section reveals, press states, click ink and short open/close motion on both menus. The Start window fades and drops on close before the native dialog closes, the cover rises in after the boot, the home index rows settle in sequence and a cue loops down the first screen until it is scrolled. Primary buttons pull toward a fine pointer, the cover icon tilts, and a 2 px progress hairline tracks scroll on long pages. The pointer is the native one; the Start window can be dragged.
- The scrollbar is styled with the brand hairline and thumb, and `scrollbar-gutter: stable` keeps it from appearing and disappearing between pages.
- All motion is disabled under `prefers-reduced-motion` and without JavaScript. Section reveals use one IntersectionObserver path in every browser, and anything already on screen is settled at load, so text never shifts while it is read.
- `.has-js` gates the Start menu and motion; the three-line menu and `<noscript>` nav remain.

## Deep audit

[Motion, mobile overlap and launch audit](audit/2026-12-04-motion-and-overlap-audit.md): the 4 December 2026 pass on sticky headings, desktop reveal drift, the boot gutter, metadata and launch readiness, with the applied fixes and verification.

[Mobile reflow audit](audit/2026-12-04-mobile-audit.md): the same day's phone pass over 150 states at six widths, default and 200% text. It covers the scorecard, form, service index, team and work cards, thanks phone, 44 px controls, the Start dialog and the home cover cue.

[Deep audit and fix plan](audit/2026-12-03-deep-audit.md): 25 findings across speed, SEO, design, UI/UX, front end and backend, with a P0-P3 plan and the fixes applied.

## Rules that apply to every page

- Brand values come only from the Brand Kit; `npm run check:brand` fails on a banned value or an em dash.
- No invented proof: no client names, logos, metrics, testimonials or awards without evidence and permission.
- Meta-only CSP: no inline `style=` and no inline scripts except JSON-LD.
- One H1 per page; heading levels never skip; every interactive element is keyboard reachable.
- Muhammad Ali is the founder. Tooba Sheikh manages the team. Abdul Hadi is a co-founder of Emplowise and a contract content strategist at Advegen. Arsal Haider Jaffri and Saad are named as co-founders in the honorable mentions.
