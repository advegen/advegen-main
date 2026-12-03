# Navigation audit

**Scope:** every internal link and hash target in the production build; the three-line menu, Start menu, top bar, home cover, breadcrumbs and footer; keyboard order, focus return, no-JavaScript and back/forward-cache behaviour; 320px to 1440px.

**Method:** build the site, crawl every HTML document for missing files, missing fragment ids, duplicated ids and incorrect `aria-current`; then exercise the routes in headless Chrome at 1440px and 390px with scripts enabled, scripts disabled, and a menu left open across a history navigation.

**Result:** 0 broken internal links, 0 broken hash targets, 0 duplicate ids. Every public route is reachable from the three-line menu and, where relevant, from the Start menu.

## Navigation model

- **Three-line menu** (`partials/site-menu.njk`): a native `<details>` dropdown. Two groups, Pages and More, list every public route with a short note. It works with no JavaScript. Scripts add Escape, outside-press, one-open-at-a-time and close-on-link behaviour.
- **Start menu** (`partials/start-menu.njk`): a native `<dialog>` with a title bar, close control, deep rail and three groups: Studio, Projects and More. It is shown only under `.has-js`, so it cannot become a dead control without scripts.
- **Home cover**: a visible row of links to Meet Advegen, Meet the team, Work and Brandvegen, plus the three-line menu.
- **Footer**: every public route, wrapped in navigation landmarks.

## Verified behaviour

- **No-JS.** The three-line menu opens and closes as a native `<details>`. Inner routes render a `<noscript>` navigation row. Start and the theme toggle are hidden; the system theme applies. The home cover links are plain anchors.
- **Keyboard.** Escape closes the three-line menu and returns focus to its summary. Escape closes the Start dialog natively and focus returns to the visible trigger. Tab wraps inside the Start dialog.
- **Current page.** The three-line menu marks the exact route with `aria-current="page"` and a visible row highlight.
- **Hash destinations.** `/work/#emplowise`, `/work/#previous`, `/meet-advegen/#research` and `/services/#content` all resolve. Section headings use `scroll-margin` so they clear the fixed top bar.
- **Layout.** No horizontal overflow at 320px, 390px, 768px, 900px or 1440px. Both menus scroll internally on short viewports.

## Fixed in this pass

| # | Issue | Fix |
|---|---|---|
| N-01 | The home rail logo was a Start button that did nothing without JavaScript. | Replaced with a static brand mark; Start stays JS-only. |
| N-02 | The three-line menu was clipped by the tape's `overflow: hidden`. | Set the tape to `overflow: visible` and positioned the dropdown under it. |
| N-03 | Duplicate landmark labels appeared because the menu is included three times on the home layout. | Each include passes a `menuId` (`header`, `mobile`, `tape`), producing unique labels. |
| N-04 | The Work page used `id="previous"` twice. | Project id renamed to `aws-community-day-karachi-2026`; the section keeps `id="previous"`. |
| N-05 | Redirect targets were double-prefixed under `PATH_PREFIX`. | Redirect templates omit the `url` filter; `HtmlBasePlugin` adds the prefix once. |
| N-06 | Opening one menu left another open. | A pointer press or menu toggle closes every other open menu. |
| N-07 | A restored page kept its dialog open and the body scroll locked. | `pageshow` closes `[open]` dialogs and all open site menus. |
| N-08 | The skip link moved the viewport but not focus. | Both layouts give `<main>` `tabindex="-1"`. |

## Open content decisions

1. **Emplowise** has no public URL. It is a non-link card on `/work/`, not a dead link.
2. **Brandvegen** is a real route and also an ongoing project. The Work card links to the cohort page.
3. **Back does not close an open menu.** Opening a menu adds no history entry, which matches native `<details>` and `<dialog>` behaviour.
4. **Deployment URL.** Canonicals, Open Graph URLs and the sitemap use `SITE_URL`. On the GitHub Pages preview they intentionally point at the production domain.
