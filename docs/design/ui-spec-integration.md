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

## 2. Home — Start Screen

| Spec zone | Markup | CSS |
|---|---|---|
| Left rail 64px | `.start-rail` | `grid-area: 1 / 1 / 4 / 2` |
| Start trigger | `.start-trigger[data-index-open]` | 64×64, hairline bottom |
| Vertical axis label | `.start-axis` | `writing-mode: vertical-rl`, rotated |
| Direct action | `.start-contact` | Bottom, purple |
| Top tape 48px | `.tidbit-tape` + 3 `.tidbit-set span` | Mist, cycles every 6s, 18s total |
| Centre canvas | `.start-stage` with `.start-lockup` | White, centred, `clamp(200px, 27vw, 360px)` |
| Bottom tape 48px | `.services-tape` + duplicated `.ticker-group` | Linear marquee, pause on hover/focus |
| Right stairs 280px | `.stairs-rail`, `.stairs`, `.stair` | Step offsets 16/40/64/88/112px |
| Active/hover | `.stair[aria-current="page"]`, `.stair:hover` | 4px purple bar via `::before` |
| Status | `.stairs-status` | `Status / 2026` + location |
| Intro | `.start-screen.is-intro` | 1.4s max, session-once, skippable |

## 3. Inner-page frame

- `.topbar` — sticky 56px, hairline bottom, white.
- `.topbar-brand` — 26px icon, home link.
- `.topbar-page` — `pageIndex` front matter: `02 / About`, `03 / Services`, `04 / Work`, `05 / Contact`, `People / …`, `Legal / …`, `404 / Not found`, `Enquiry / Received`.
- `.index-button` + `.topbar-cta` — right actions; CTA hidden below 768px.
- Every inner page still ends with the deep-purple `.cta-band` and the dark footer.

## 4. Index drawer

- One `<dialog id="index-drawer">` in `partials/index-drawer.njk`, included by both layouts.
- Deep purple `#2D133D`, lilac numbers, white labels, 24px desktop / 16px mobile steps.
- Opens from `[data-index-open]`; closes on Close, Escape (native), backdrop click, or link activation.
- `body.drawer-open` blocks background scroll.
- Secondary links: Ali Nisar, Abdul Hadi, Privacy, Terms, email, phone.

## 5. Components

- **Buttons** — uppercase Manrope 600 14px, `0.08em`, 14×28px padding, instant invert on hover.
- **Cards** — 1px hairline cells, white, no shadow, no radius.
- **Inputs** — 1px charcoal border, white, 2px purple focus outline at 2px offset.
- **Intent selector** — 3-column segmented control sharing one outer border; checked segment filled purple; descriptions hidden visually but kept for assistive technology.
- **Tags** — square, hairline.

## 6. Responsive

- `≤ 1023px`: right rail narrows to 240px, final step offset reduced to 96px.
- `≤ 767px`: left/right rails hide; 56px mobile bar, 40px top tape, flexible stage, 44px bottom tape; drawer becomes full viewport with 16px steps.
- `≤ 640px` height on desktop: lockup and spacing compress.

## 7. Deliberate deviations

1. **Raster lockup.** The kit has no SVG; the centre uses `logo-primary-1006.webp/png` in a `<picture>`. ADR-0006 stands.
2. **Home carries no footer.** A `100dvh` frame has no scroll; the index rail and drawer cover the footer's navigation role.
3. **Duplicate tagline removed.** The lockup image already contains "Branding built on strategy"; the centre shows the lockup plus one lede, not a repeated line.
4. **The old home sections moved, not deleted.** Services, method, projects and standards remain on `/services`, `/work`, `/about` and project pages.
5. **No-JS fallback.** `<noscript>` home links plus the inner-page footer cover navigation without the dialog.

## 8. Visual verification

Captured from the production build on 2 December 2026, after the session intro settled.

| Surface | 1440px | 390px |
|---|---|---|
| Start Screen | [desktop](../screenshots/home.png) | [mobile](../screenshots/home-mobile.png) |
| Index drawer | [desktop](../screenshots/drawer.png) | [mobile](../screenshots/drawer-mobile.png) |
| Services | [desktop](../screenshots/services.png) | [mobile](../screenshots/services-mobile.png) |
| Contact | [desktop](../screenshots/contact.png) | — |

The full set, including Work, project detail, About, Ali Nisar, Abdul Hadi and the system pages, is in the [screenshot gallery](../screenshots/README.md).
