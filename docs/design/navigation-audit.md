# Navigation audit

**Scope:** every internal link and hash target in the production build; the Index drawer, Start menu, top bar, home cover, breadcrumbs and footer; keyboard order, focus return, no-JavaScript, no-`showModal` and back/forward-cache behaviour; 320px–1440px.

**Method:** build the site, crawl all 17 HTML documents for missing files, missing fragment ids, duplicated ids and incorrect `aria-current`; then exercise the same routes in headless Chrome at 1440px and 390px with scripts enabled, scripts disabled, `HTMLDialogElement.prototype.showModal` removed, and a dialog left open across a history navigation.

**Result after fixes:** 0 broken internal links, 0 broken hash targets, 0 duplicate ids. Every site route is reachable from the Index page and from either menu.

## Fixed in this pass

| # | Issue | Fix |
|---|---|---|
| N-01 | The Index drawer did not list `/index/` itself and showed no current state on that page. | Added **All pages** to the drawer footer with `aria-current="page"` on `/index/`. |
| N-02 | Project detail routes marked **Work** with `aria-current="page"` even though the current page was a child. | Exact routes use `aria-current="page"`; parent sections use `aria-current="true"` with the same visible marker. |
| N-03 | `aria-haspopup="dialog"` was hard-coded on the **Index** link. Without JavaScript the link navigates to a page, so the popup affordance was false. | The controller adds `aria-haspopup` and `aria-controls` only when `showModal` exists and the dialog can actually open. |
| N-04 | Switching Index → Start closed the first dialog and left focus on `<body>` when the second closed, because the focused switch button had been removed from the top layer. | Each dialog remembers its opener; the switch passes that origin to the next dialog and focus returns to the control that started the sequence. |
| N-05 | Tab from the last control in a modal moved focus to the document body before wrapping. The docs claimed a focus trap that the code did not implement. | Added an explicit Tab/Shift+Tab wrap inside each dialog. Focus no longer disappears. |
| N-06 | Leaving a page with a menu open and pressing Back restored the page with the dialog still open and the body scroll locked. | `pageshow` closes any restored `[open]` dialog and clears `dialog-open` when the page comes from the back/forward cache. |
| N-07 | `/index/` said “Every page” but omitted the three project detail pages. | Added a generated **Projects** section from `collections.projects`. |
| N-08 | The two footer link columns had headings but no navigation landmarks. | Wrapped both in `<nav aria-labelledby>`; the footer now exposes **Studio** and **Contact** landmarks. |
| N-09 | The home page rendered About / Work / Contact twice without JavaScript (the visible cover row plus a `<noscript>` row). | Removed the redundant `<noscript>` block; the cover row is always visible. |
| N-10 | Several text navigation links were 18–21px tall on touch screens. | Cover links, drawer footer links and the menu switch link now have a 24px minimum target height. |
| N-11 | “Projects” in the Index page went to `/work/#projects` while the Start menu’s “Projects” went to `/work/`. | Both now use `/work/`; the project pages themselves are listed separately on `/index/`. |
| N-12 | The skip link scrolled to `#main` but left focus on `<body>`, so the next Tab could traverse the header again. | Both layouts give `<main>` `tabindex="-1"`; the skip link now moves focus into the content. |

## Verified behaviour

- **Link-first Index.** Every **Index** control is an `<a href="/index/">`. With JavaScript it opens the drawer and prevents the default; without JavaScript, or without `showModal`, it navigates to the page. Modified clicks and middle-clicks still open a new tab.
- **Start fallback.** The Start button is hidden without JavaScript. With JavaScript but no `showModal`, it navigates to `/index/#ecosystem`.
- **No-JS site nav.** Inner routes render an in-flow Home / About / Services / Work / Contact row; the home cover carries About / Work / Contact / All pages.
- **Keyboard.** The skip link moves focus to `main`; Close is focused on open; Tab wraps inside the dialog; Escape closes; focus returns to the opener. Switching between the two menus returns focus to the control that started the sequence.
- **Current page.** Exact route = `aria-current="page"`; a parent section on a detail page = `aria-current="true"`. Both are visible as a row highlight and accent numeral; the drawer footer marks the current secondary page.
- **Hash destinations.** `/work/#projects`, `/work/#partners` and `/work/#fit` land 96px below the viewport top, clear of the 56px sticky top bar.
- **Layout.** No horizontal overflow at 320px, 390px, 768px, 900px or 1440px. Both dialogs scroll internally on short viewports.

## Open content decisions (not navigation bugs)

1. **Brandvegen** is the seventh Start destination but has no route. It is rendered as a non-interactive `In build` row, which is honest; it is not a dead link.
2. **Brands enhanced by Advegen** and **On-going projects** both point at `/work/#projects`. If they are meant to be different lists, the Work page needs distinct anchored sections; otherwise one label can be retired.
3. **Back does not close an open dialog.** Opening a menu adds no history entry, which matches native `<dialog>` behaviour; Back leaves the page.
4. **Deployment URL.** Canonicals, Open Graph URLs and the sitemap use `SITE_URL` (production `https://advegen.com`). On the GitHub Pages preview they intentionally point at the production domain; set `SITE_URL` per environment when the domain changes.
