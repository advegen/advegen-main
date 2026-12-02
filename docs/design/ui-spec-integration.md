# UI specification integration map

**Spec:** Advegen Master UI Specification v1.0 (2026-12-02)
**Status:** implemented · **Build:** `npm run build` · **Decision:** [ADR-0008](../adr/0008-start-screen-ui.md)

## 1. Foundations

| Spec | Implementation | Notes |
|---|---|---|
| Brand palette | `src/assets/css/tokens.css` | `#43225E`, `#4F2B62`, `#2D133D`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#E4DFEA` |
| `0px` radius | `--radius: 0px` | Buttons, inputs and tags inherit it |
| 1px hairlines | `--hairline: 1px solid var(--line)` | Top bar, rails, tapes, stairs, cards |
| No gradients / shadows / glow | `scripts/check-brand.mjs` | Build fails on `gradient`, `box-shadow`, `text-shadow`, `backdrop-filter` |
| Display type | League Spartan 700/800 | Self-hosted variable WOFF2 |
| UI/body type | Manrope 400/500/600 | Self-hosted variable WOFF2 |
| Display size | `--step-5` = `clamp(2.75rem, 6vw, 4.5rem)` | 1.02 line-height, `-0.02em` |
| Body size | `--step-0` = `1.125rem` | 1.65 line-height |
| Tape/label size | `0.6875–0.875rem`, uppercase, `0.08–0.14em` | |
| Semantic colour | `--surface`, `--text`, `--heading`, `--accent-ink`, `--line`, `--btn-*` | Components consume roles, never raw brand values |
| Dark theme | `:root[data-theme="dark"]`, `prefers-color-scheme`, `color-scheme` | Derived only from deep purple, charcoal, lilac and mist; same hairlines and 0px radii |
| Muted ink contrast | `--ink-40: #766f7b` (light), `#8f819d` (dark) | ≥4.8:1 on surface at the 9–10px sizes where it is used |

## 2. Home — Start Screen

| Spec zone | Markup | CSS |
|---|---|---|
| Left rail 64px | `.start-rail` | `grid-area: 1 / 1 / 4 / 2` |
| Start trigger | `.start-trigger[data-index-open]` | 64×64, hairline bottom |
| Vertical axis label | `.start-axis` | `writing-mode: vertical-rl`, rotated |
| Direct action | `.start-contact` | Bottom, purple |
| Top tape 48px | `.tidbit-tape` + `.tidbit-set span` + `.start-index` | Mist, philosophy line and a closed `INDEX 05` control |
| Editorial cover | `.cover`, `.cover-meta`, `.cover-body`, `.cover-copy` | Kicker/place rule, fluid headline block |
| Headline | `.cover-title` | League Spartan 800, `clamp(3rem, 7.2vw, 7.5rem)`, plum with a purple second line |
| Brand panel | `.cover-mark` | Deep purple `#2D133D`, reverse logomark, four-channel line |
| Service index | `nav` + `.cover-services` + `.cover-service` | Five linked pillars generated from `services.json` |
| Bottom tape 48px | `.services-tape` + duplicated `.ticker-group` | Linear marquee, pause on hover/focus |
| Index | shared `<dialog>` | Closed by default; opens from the top tape, mobile bar or rail trigger |
| Start menu | shared `<dialog>` | Rail logo, top tape `START 07` and the mobile bar open the ecosystem menu; separate from the site Index |
| Intro | `.start-screen.is-intro` | 1.4s max, session-once, skippable |

The stepped `.stairs` / `.stair` styles now serve only the drawer and the inner-page trigger; the always-open 280px rail has been removed.

## 3. Inner-page frame

- `.topbar` — sticky 56px, hairline bottom, white.
- `.topbar-brand` — 26px icon, home link; swaps to the reverse mark in dark.
- `.topbar-page` — `pageIndex` front matter: `02 / About`, `03 / Services`, `04 / Work`, `05 / Contact`, `People / …`, `Legal / …`, `404 / Not found`, `Enquiry / Received`.
- `.theme-toggle` + `.start-button` + `.index-button` + `.topbar-cta` — right actions; CTA hidden below 900px, menus remain.
- Every inner page still ends with the deep-purple `.cta-band` and the dark footer.
- `<noscript>` adds a plain site nav below the top bar so inner pages stay navigable without the dialog.

## 4. Index drawer and Start menu

- One `<dialog id="index-drawer">` and one `<dialog id="start-menu">`, included by both layouts.
- **Division of labour.** Index maps the site's own routes; Start maps the wider Advegen ecosystem. A footer link in each switches to the other without a round trip to the page.
- Index: deep purple `#2D133D`, lilac numbers, white labels, 24px desktop / 16px mobile steps. Start: full-screen deep dialog, two columns `0.82fr / 1.18fr`, reverse mark and philosophy on the left, the ecosystem list on the right.
- Start rows come from `site.startMenu`: Projects (`/work/`), Muhammad Ali (`/muhammad-ali/`), Advegen playbook (`/work/advegen-method/`), Partners (`/work/#partners`), Brands we want to work with (`/work/#fit`), Brands enhanced by Advegen (`/work/#projects`), Brandvegen (pending). Status chips read `Live` or `In build`; pending rows are `<div class="start-item is-pending">`, not links.
- Opens from `[data-index-open]` / `[data-start-open]`; closes on Close, Escape (native), backdrop click, or link activation. `aria-haspopup` and `aria-controls` are added by the controller only when a modal can open, so the no-JS Index link is announced as a link.
- The controller wraps Tab and Shift+Tab inside the open dialog, returns focus to the opener (including across an Index/Start switch), and closes any dialog restored by the back/forward cache. `body.dialog-open` blocks background scroll; the custom cursor is re-parented into whichever dialog is open so it renders above the top layer.
- The Index drawer marks the exact route with `aria-current="page"` and a parent section on a detail route with `aria-current="true"`; its footer links to `/index/` with the same current marking.

## 5. Components

- **Buttons** — uppercase Manrope 600 14px, `0.08em`, 14×28px padding, instant invert on hover.
- **Cards** — 1px hairline cells, white, no shadow, no radius.
- **Inputs** — 1px charcoal border, white, 2px purple focus outline at 2px offset.
- **Intent selector** — 3-column segmented control sharing one outer border; checked segment filled purple; descriptions hidden visually but kept for assistive technology.
- **Tags** — square, hairline.
- **Services tree** — a Branding root panel (deep purple, white text in both themes) above five branch cells; 1px separators come from 1px grid gaps over a line-coloured background, never shadows. Branches are `<details open>` with a plus/minus indicator; leaves sit on a hairline rail. Content and Omnichannel repeat the pattern as standalone rooted trees.

## 6. Responsive

- `≥ 1200px`: two-column cover body; five service columns with a wider final column so “Omnichannel Marketing” stays on one line.
- `768–1199px`: cover body stacks; the brand panel becomes a horizontal lockup; service index becomes two columns with the fifth spanning the row.
- `≤ 767px`: left rail and top-tape index hide; 56px mobile bar with theme toggle, `START` and `INDEX`, auto-height top tape that wraps, single-column service list at 18px titles / 12px descriptors, 48px bottom tape; drawer becomes full viewport with 24px steps and 44px controls; the Start menu stacks to one column with a compact brand head.
- `≤ 380px`: brand panel tightens to a 64px logomark and 1.05rem channel line so “Branding / Search” stays on one line.
- `≤ 640px` height on desktop: headline and spacing compress, service index hides.
- Reduced motion: intro and ticker animation stop; the ticker becomes a thin-scrollbar overflow region; page transitions, reveals and pointer interpolation are disabled.

## 7. Motion, pointer and installability

- **Page transitions.** `@view-transition { navigation: auto }` in `components.css`; old root fades out, new root rises in. `prefers-reduced-motion: reduce` sets both animations to `none !important`.
- **Scroll reveals.** `main > .section > .container` uses `animation-timeline: view()` with `animation-range: cover 0% cover 14%`, inside `@supports (animation-timeline: view())`. Content is visible without support.
- **Pointer.** `assets/ts/main.ts` builds a single `.cursor` (ring, dot, label) after `DOMContentLoaded`. It only reacts to mouse and pen events, follows with a transform-only rAF lerp, grows and tints over `[data-cursor-label]`, fills on `pointerdown`, expands on navigation, and is skipped entirely for coarse pointers and reduced motion. CSS gates display on `pointer: fine` / `any-pointer: fine` / not-coarse.
- **Press states.** One-pixel depression on `:active` inside `(hover: hover)`.
- **Safe areas.** `viewport-fit=cover`, `env(safe-area-inset-*)` on the top bar, start screen rows and bottom tapes.
- **Manifest.** `src/manifest.njk` emits `/manifest.webmanifest` with `start_url` and `scope` from `pathPrefix`, `theme_color #43225e`, `display: standalone` and 192/512 icons.
- **Budgets.** ~6.6KB minified JS and ~53.6KB minified CSS for the whole site, fonts self-hosted.

## 8. Deliberate deviations

1. **Raster logomark.** The kit has no SVG; the brand panel uses `logo-reverse-512.png` with `fetchpriority="high"`. ADR-0006 stands.
2. **Home carries no footer.** The desktop frame is `100dvh`; on mobile the cover scrolls. The visible service index, drawer and `<noscript>` links cover the footer's navigation role.
3. **The headline is real text.** `Branding built on strategy.` is the H1, styled as a display headline rather than baked into the lockup image.
4. **The old home sections moved, not deleted.** Services, method, projects and standards remain on `/services`, `/work`, `/about` and project pages.
5. **No-JS fallback.** `<noscript>` home links and the visible service index cover the home route; inner pages get a plain `<noscript>` site nav below the top bar. The theme follows the system preference and the toggle stays hidden.
6. **Index on demand.** The 280px stairs rail is gone; `INDEX 05` in the top tape (and `INDEX` in the mobile bar) opens the shared drawer. See [ADR-0009](../adr/0009-editorial-cover-home.md).
7. **Two menus, deliberately.** Index is the site map; Start is the ecosystem map. Keeping them separate stops the drawer from turning into an unbounded list of destinations that are not pages yet. Pending Start rows are visible but inert, so the design stays honest until those surfaces ship.

## 9. Visual verification

Captured from the production build on 2 December 2026, after the session intro settled, with reduced motion emulated so the ticker rests at its first frame. Mobile captures are full-page. Dark captures use `prefers-color-scheme: dark`.

| Surface | Light 1440px | Dark 1440px | Mobile 390px |
|---|---|---|---|
| Start Screen | [desktop](../screenshots/home.png) | [dark](../screenshots/home-dark.png) | [mobile](../screenshots/home-mobile.png) · [dark](../screenshots/home-mobile-dark.png) |
| Start menu | [desktop](../screenshots/start-menu.png) | [dark](../screenshots/start-menu-dark.png) | [mobile](../screenshots/start-menu-mobile.png) · [dark](../screenshots/start-menu-mobile-dark.png) |
| Index drawer | [desktop](../screenshots/drawer.png) | [dark](../screenshots/drawer-dark.png) | [mobile](../screenshots/drawer-mobile.png) |
| Services | [desktop](../screenshots/services.png) | — | [mobile](../screenshots/services-mobile.png) |
| Contact | [desktop](../screenshots/contact.png) | [dark](../screenshots/contact-dark.png) | — |

The full set, including Work, project detail, About, Muhammad Ali, Abdul Hadi and the system pages, is in the [screenshot gallery](../screenshots/README.md). The prioritised gap analysis is in [improvement-audit.md](improvement-audit.md).
