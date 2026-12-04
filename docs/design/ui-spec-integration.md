# UI specification integration map

**Spec:** Advegen Master UI Specification v1.0
**Status:** implemented, updated for the December 2026 simplification
**Build:** `npm run build`

## 1. Foundations

| Spec | Implementation | Notes |
|---|---|---|
| Brand palette | `src/assets/css/tokens.css` | `#43225E`, `#4F2B62`, `#2D133D`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA` |
| `0px` radius | `--radius: 0px` | Buttons, inputs and tags inherit it |
| 1px hairlines | `--hairline: 1px solid var(--line)` | Top bar, rails, tapes, cards |
| No gradients, shadows or glow | `scripts/check-brand.mjs` | Build fails on `gradient`, `box-shadow`, `text-shadow`, `backdrop-filter` |
| No em dashes | `scripts/check-brand.mjs` | Build fails on a literal em dash in source |
| Display type | League Spartan 700/800 | Self-hosted variable WOFF2 |
| UI/body type | Manrope 400/500/600 | Self-hosted variable WOFF2 |
| Display size | `--step-5` | Fluid clamp, tight line-height |
| Body size | `--step-0` | 1.65 line-height |
| Semantic colour | `--surface`, `--text`, `--heading`, `--accent-ink`, `--line`, `--btn-*` | Components consume roles, never raw brand values |
| Dark theme | `:root[data-theme="dark"]`, `prefers-color-scheme`, `color-scheme` | Derived only from the Brand Kit palette; same hairlines and `0px` radii |

## 2. Home: start layout

| Zone | Markup | CSS |
|---|---|---|
| Left rail | `.start-rail` | Static brand mark, vertical studio line, contact link |
| Rail mark | `.start-trigger` | Static logo, hairline bottom; not a control |
| Vertical axis label | `.start-axis` | `writing-mode: vertical-rl`, rotated |
| Utility tape | `.utility-tape` | Mist, theme toggle, Start, three-line menu; right-aligned |
| Cover stage | `.start-stage` | Full Deep Purple `#2D133D` field, one centred column |
| Cover mark | `.cover-icon` | Official reverse icon, 240 to 480 px |
| Headline | `.cover-title` | League Spartan 800, white with a lilac second line |
| Action | `.start-actions` | One white Start a project button |
| Start menu | shared `<dialog>` | Compact Windows 98 window, docked bottom-right and draggable, hidden without `.has-js` |
| Three-line menu | shared `<details>` | Works without JavaScript |

The old stepped index and its drawer are gone. The home layout no longer mounts them.

## 3. Inner-page frame

- `.topbar`: sticky 56px, hairline bottom, surface colour.
- `.topbar-brand`: icon, home link; swaps to the reverse mark in dark.
- `.topbar-page`: `pageIndex` front matter, for example `02 / Meet Advegen`, `03 / Meet the team`, `04 / Services`, `05 / Work`, `06 / Brandvegen`, `07 / Contact`.
- `.theme-toggle`, `.start-button`, `.site-menu` and `.topbar-cta`: right actions. Start and the theme toggle are JS-gated; the three-line menu is always available.
- Every inner page ends with the deep-purple `.cta-band` and the dark footer. The footer brand is the finalized horizontal reverse lockup from the 2026 Brand Kit, 15 rem wide so the lilac tagline stays readable; the image carries the accessible name `Advegen` and the tagline is treated as decoration.
- `<noscript>` adds a plain site nav below the top bar.

## 4. Three-line menu and Start menu

- **Three-line menu** (`partials/site-menu.njk`): native `<details>` and `<summary>` with a three-line icon. It opens a full-screen index of the five key pages from `site.keyPages`, each a large numbered row with a note and current-page marking. The footer carries Team, Brandvegen, Privacy, Terms, contact, WhatsApp and phone. Works with no JavaScript. Scripts add Escape, focus entry, a Tab trap, body lock and close-on-link behaviour.
- **Start menu** (`partials/start-menu.njk`): native `<dialog>` with a title bar, a deep-purple rail (`Advegen / 2026`) and three groups from `site.startMenu`: Studio, Projects and More. Each row has a glyph, label, note and status chip. It opens upward from the bottom-right, caps its height so the list scrolls inside the panel, and now behaves like a window on desktop.
- **Movable window.** At `>= 768px` on fine pointers the title bar is the drag handle: pointer drag, arrow keys (16 px, or 48 px with Shift) and double-click to snap back to the bottom-right. It is clamped to an 8 px viewport margin and the position is kept for the tab in `sessionStorage["advegen-start-pos"]`. Below 768 px or on coarse pointers the handle loses its tab stop and the menu stays anchored full-width.
- **Title-bar clock.** A decorative, `aria-hidden` `KHI HH:MM` readout in Karachi time sits before the close control, refreshes every 15 seconds, and is hidden without JavaScript and below 360 px.
- **Division of labour.** The three-line menu is the five-page site index. Start is the studio, projects and working relationships. No switch links: both are always available.
- **Focus.** Escape closes either menu and returns focus to its trigger. The Start dialog wraps Tab, including the title-bar handle while it is focusable. `pageshow` closes anything left open after a back/forward-cache visit.

## 5. Components

- **Buttons**: uppercase Manrope 600, instant invert on hover.
- **Cards**: 1px hairline cells, surface, no shadow, no radius.
- **Inputs**: 1px border, surface, 2px purple focus outline at 2px offset.
- **Intent selector**: segmented control sharing one outer border; checked segment filled purple.
- **Tags**: square, hairline.
- **Service profile strip**: a sticky deep-purple strip under the top bar. The label sits in lilac, links in white, and a 1px divider separates each item. Hover and focus add an 8% white wash and a 2px lilac underline.
- **Services scorecard**: a native table in cricket scorecard form. Four `<tbody>` groups, each led by a captain row and followed by service rows. The header is deep purple; captain rows use `--surface-soft`; 1px hairlines only; no radius, shadow or gradient. A separate content map sits outside the four pillars.
- **Stat grid**: hairline cells for research counts, value, label and detail.
- **Team grid**: monogram, name, role, status and focus list, two columns on desktop.

## 6. Responsive

- `>= 768px`: the frame is two rows, 48 px utility tape plus the stage; the cover centres one icon, headline and action.
- `<= 767px`: the rail and utility tape are hidden and a 56 px mobile bar takes the first row; the cover fills the stage. The bar wraps rather than clipping at 200% text zoom.
- Short desktop viewports cap the icon at `min(23vh, 15rem)`; landscape phones shrink it to `clamp(64px, 14vh, 120px)` and hide the axis label.
- Reduced motion: page transitions, reveals, menu stagger, magnetic buttons and cover tilt are disabled; the progress hairline still reports position without animation.

## 7. Motion, pointer and installability

- **Page transitions.** `@view-transition { navigation: auto }`; disabled under reduced motion.
- **Scroll reveals.** One IntersectionObserver reveal; content already on screen is settled at load.
- **Scroll progress.** A 2 px `--accent-ink` hairline pinned to the top of the viewport on scrollable pages, scaled with `scaleX` inside `requestAnimationFrame`, hidden when the page does not scroll.
- **Pointer.** The native pointer everywhere; no custom cursor. On fine pointers, primary buttons pull up to 6 x 4 px toward the pointer and the cover icon tilts up to 2.6° inside a 1200 px perspective.
- **Press states.** One-pixel depression on `:active` inside `(hover: hover)`.
- **Safe areas.** `viewport-fit=cover` and `env(safe-area-inset-*)`.
- **Manifest.** `src/manifest.njk` emits a path-aware manifest with `theme_color #43225e`.
- **Budgets.** Under 60KB minified CSS and a small TypeScript bundle; fonts self-hosted.

## 8. Deliberate deviations

1. **Raster logomark.** The kit has no SVG; the cover uses the reverse PNG at 1991 px with `fetchpriority="high"`.
2. **No footer on home.** The home route is a single cover; the rail and mobile bar carry the brand, contact and both menus.
3. **The headline is real text.** `Branding built on strategy.` is the H1.
4. **Nine public routes.** About, the person pages and project detail routes were folded into Meet Advegen, Meet the team and Work. Old routes redirect.
5. **Windows 98 is a visual reference, not a skin.** The Start menu borrows the title bar and bevel structure but uses brand tokens, flat rules and `0px` radius, with no gradients or shadows. Its title-bar drag is the one desktop behaviour it keeps.
6. **Two menus, no switching.** The three-line menu and Start are independent and always reachable; there is no mode switch to learn.

## 9. Visual verification

| Surface | Light 1440px | Dark 1440px | Mobile 390px |
|---|---|---|---|
| Home | [desktop](../screenshots/home.png) | [dark](../screenshots/home-dark.png) | [mobile](../screenshots/home-mobile.png) |
| Three-line menu | [desktop](../screenshots/menu.png) | n/a | [mobile](../screenshots/menu-mobile.png) |
| Start menu | [desktop](../screenshots/start-menu.png) | [dark](../screenshots/start-menu-dark.png) | [mobile](../screenshots/start-menu-mobile.png) |
| Services | [desktop](../screenshots/services.png) | n/a | [mobile](../screenshots/services-mobile.png) |
| Contact | [desktop](../screenshots/contact.png) | [dark](../screenshots/contact-dark.png) | n/a |

The full set is in the [screenshot gallery](../screenshots/README.md).
