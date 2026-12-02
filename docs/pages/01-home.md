# Page Doc — Home (`/`)

**Page index:** 01 · **Template:** `src/index.njk` · **Layout:** `layouts/start.njk`
**Last verified:** 2026-12-02
**Screenshots:** [desktop](../screenshots/home.png) · [mobile](../screenshots/home-mobile.png)

## 1. Purpose
The front door. It presents the identity as a full-viewport start screen, routes to the five main pages, and drives the single primary action: start a project.

## 2. Audience & entry points
Founders and marketing leads arriving from search, LinkedIn, outbound or a direct link; returning visitors who want the index rather than a pitch.

## 3. Content source
| Claim | Source |
|---|---|
| Lockup and tagline | Brand Kit 2026 (`logo-primary-1006`) |
| Philosophy line | Brand Kit / `site.philosophy` |
| Lede and service breadth | Company Profile + D4 |
| Stairs / drawer items | `site.stairs` |
| Ticker services | Brand Kit + `services.json` (brand strategy, positioning, identity systems, SEO, AEO & GEO, content, social) |
| Status / location | `site.country` |

No client logos, testimonials, metrics or awards are shown.

## 4. Structure
Start screen → left rail / top tape / centre / bottom tape / right rail → index drawer. No footer by design.

## 5. Components used
`partials/head.njk`, `partials/index-drawer.njk`; `.start-screen`, `.start-rail`, `.start-trigger`, `.start-axis`, `.start-contact`, `.tidbit-tape`, `.start-stage`, `.start-lockup`, `.start-lede`, `.start-actions`, `.services-tape`, `.ticker`, `.ticker-toggle`, `.stairs-rail`, `.stairs`, `.stair`, `.start-mobilebar`.

## 6. Data contract
| Source | Fields used |
|---|---|
| `site.json` | `name`, `tagline`, `philosophy`, `description`, `email`, `phone`, `country`, `stairs` |
| Collections | none — the home page is intentionally not collection-driven |

## 7. States
- Intro: `.is-intro` for 1.4s, session flag `advegen-intro`, skipped by pointer or reduced motion.
- Ticker: `.has-js` enables motion; `.is-paused` toggled by the button; no JS leaves a scrollable static list.
- Drawer: `<dialog>` closed/open; `body.drawer-open` locks scroll.
- No JS: no intro, no ticker motion, no drawer; desktop stairs and `<noscript>` links remain.

## 8. Accessibility
- Hidden H1, lockup `alt="Advegen"`.
- Landmarks: mobile header, two asides, main, dialog.
- Desktop stairs are links with `aria-current="page"` on Home.
- Drawer: `aria-labelledby`, native focus trap, Escape, visible close.
- Ticker: pause/play button with `aria-pressed`; hover pause; reduced motion static.
- Focus outline 2px purple; skip link.
- Contrast: white on `#43225E` 12.89:1; plum on white 11.32:1; charcoal 17.26:1.

## 9. Performance
- LCP: the lockup. WebP is preloaded (`logo-primary-1006.webp`, 68 KB) and displayed at ≤ 360px.
- No images besides the lockup and 26px icon; no third-party requests.
- CSS one bundle (~46 KB unminified dev); JS one module (contact + drawer + ticker + intro).
- Fonts: 2 preloaded WOFF2 (latin).

## 10. SEO / AEO
- Title: `Advegen — Branding built on strategy`
- Description: studio summary, 175 chars.
- JSON-LD: Organization + WebSite (sitewide, from `site.json`).
- Internal links: stairs to `/`, `/about/`, `/services/`, `/work/`, `/contact/`; CTAs to `/contact/` and `/services/`; drawer secondary links.
- The page is a navigation surface, so the deep content lives on the linked pages rather than here.

## 11. Open items
- Official SVG lockup and match to `logo-primary.svg` (client).
- Real case studies remain off the home page until approved.
- Consider a subtle current-page indicator in the mobile bar if analytics show confusion.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial scrolling home page (hero, why, services, projects, method, CTA) |
| 2026-12-02 | Replaced with Start Screen architecture per UI spec v1.0; added drawer, ticker pause, intro |
