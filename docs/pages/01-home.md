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
| Reverse logomark | Brand Kit 2026 (`logo-reverse-512`) |
| Headline `Branding built on strategy.` | Brand Kit 2026 tagline |
| Philosophy line | Brand Kit / `site.philosophy` |
| Lede and service breadth | Company Profile + D4 |
| Service index and ticker services | Brand Kit + `services.json` |
| Drawer items | `site.stairs` |
| Status / location | `site.country` |

No client logos, testimonials, metrics or awards are shown.

## 4. Structure
Start screen → left rail / top tape / editorial cover / bottom tape → index drawer. The cover holds a kicker/place rule, the H1 and lede, two actions, a deep-purple brand panel and a five-pillar service index. No footer by design.

## 5. Components used
`partials/head.njk`, `partials/index-drawer.njk`; `.start-screen`, `.start-rail`, `.start-trigger`, `.start-axis`, `.start-contact`, `.tidbit-tape`, `.start-index`, `.start-stage`, `.cover`, `.cover-meta`, `.cover-body`, `.cover-title`, `.start-lede`, `.start-actions`, `.cover-mark`, `.cover-services`, `.cover-service`, `.services-tape`, `.ticker`, `.ticker-toggle`, `.stairs`, `.stair`, `.start-mobilebar`.

## 6. Data contract
| Source | Fields used |
|---|---|
| `site.json` | `name`, `tagline`, `philosophy`, `description`, `email`, `phone`, `country`, `stairs` |
| Collections | none — the home page is intentionally not collection-driven |

## 7. States
- Intro: `.is-intro` for 1.4s, session flag `advegen-intro`, skipped by pointer or reduced motion.
- Ticker: `.has-js` enables motion; `.is-paused` toggled by the button; no JS leaves a scrollable static list.
- Drawer: `<dialog>` closed/open; `body.drawer-open` locks scroll.
- No JS: no intro, no ticker motion, no drawer; the visible five-pillar service index and `<noscript>` links remain.

## 8. Accessibility
- One visible H1 (`Branding built on strategy.`), with a visually hidden `Advegen — ` prefix; the reverse logomark carries `alt="Advegen"`.
- Landmarks: aside (start rail), aside (brand panel), nav (service index), main, dialog.
- The service index is five real links to `/services/#pillar`; the drawer's stairs use `aria-current="page"` on Home.
- Drawer: `aria-labelledby`, native focus trap, Escape, visible close, focus returned to the opener.
- Ticker: pause/play button with `aria-pressed`; hover pause; reduced motion static.
- Focus outline 2px purple; skip link.
- Contrast: white on `#43225E` 12.89:1; plum on white 11.32:1; charcoal 17.26:1.

## 9. Performance
- LCP: the reverse logomark (`logo-reverse-512.png`, preloaded with `fetchpriority="high"`) or the H1 text on first paint.
- One image besides the 26px icon; no third-party requests.
- CSS one bundle (~51 KB unminified dev); JS one module (contact + drawer + ticker + intro).
- Fonts: 2 preloaded WOFF2 (latin).

## 10. SEO / AEO
- Title: `Advegen — Branding built on strategy`
- Description: studio summary, 175 chars.
- JSON-LD: Organization + WebSite (sitewide, from `site.json`).
- Internal links: service index to five `/services/#pillar` anchors; CTAs to `/contact/` and `/services/`; drawer stairs to `/`, `/about/`, `/services/`, `/work/`, `/contact/` plus secondary links.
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
| 2026-12-02 | Replaced the always-open 280px stairs rail with an on-demand index and an editorial cover: visible H1, reverse-logo panel, five-pillar service index, scrolling mobile layout |
