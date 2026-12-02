# ADR-0008: Start-screen architecture and flat structural UI

Status: accepted (2026-12-02) · Updated in part by [ADR-0009](0009-editorial-cover-home.md)

Context:
A master UI specification (v1.0) was supplied that changes the visual system from a conventional scrolling marketing homepage to a full-viewport "Start Screen" with a four-sided frame, and tightens the inner-page chrome to a 56px persistent bar with a stepped index drawer. It also mandates pure flat geometry: `0px` radius, 1px hairline structure, no gradients, no shadows, uppercase segmented form tabs, and no stock imagery. The existing build already banned gradients and shadows and used the Brand Kit palette, but the home page was a long editorial scroll and the header was a conventional logo + nav + CTA bar.

Decision:
Adopt the specification as the site's UI system.

- Home (`/`) uses `layouts/start.njk`: a `100dvh` CSS Grid of `64px / 1fr / 280px` columns and `48px / 1fr / 48px` rows. Left start rail (index trigger, vertical axis label, contact), top tidbit tape, centre lockup, bottom services ticker, right stepped index rail, plus a mobile 56px bar and stacked tapes.
- Inner pages keep `layouts/base.njk` but the header partial becomes a 56px persistent top bar: icon home link, current page index centred, `Index` drawer trigger and `Start a project` CTA.
- One native `<dialog>` index drawer is shared by home and inner pages. It opens from any `[data-index-open]` and closes on the close button, Escape, backdrop click, or link activation.
- The start-screen intro plays once per session via `sessionStorage`, is skippable on pointer down, and never plays under `prefers-reduced-motion: reduce`.
- `--radius` becomes `0px`; buttons become uppercase Manrope 600 14px with `0.08em` tracking and an instant colour inversion; cards become 1px hairline cells; inputs use 1px charcoal borders with a 2px purple focus outline; the contact intent selector becomes a three-column segmented control.
- `src/assets/css/frame.css` owns the frame, drawer and flat overrides in a `frame` cascade layer placed after `components` and before `pages`.

Consequences:
Easy: the identity now reads as one system on every route; the frame is pure CSS Grid with no layout library; the drawer is accessible and JS-light; no new dependencies; the brand guard already enforces the no-gradient/no-shadow rules.

Hard: the home page no longer carries the long-form service, method and project sections. That content now lives on `/services`, `/work`, `/about` and the project pages, and the home page is a navigation surface. The logo remains raster because no SVG exists (ADR-0006), so the centre lockup is a `<picture>` with WebP/PNG rather than the specified `logo-primary.svg`. The 280px rail is reduced to 240px between 768 and 1024px, and drawer step offsets become 16px on mobile, to keep labels from clipping. A no-JS visitor on a narrow screen loses the drawer; a `<noscript>` link row on the home stage and the footer links on inner pages are the fallback.

Alternatives rejected:
- Keep the old scrolling home page and add the frame only to inner pages: rejected because the specification defines the home page as the start screen.
- Rebuild the drawer with a checkbox hack: rejected because focus management, Escape and top-layer behaviour come free with `<dialog>`.
- Introduce a component framework for the frame: rejected as unnecessary for one grid and one dialog, and it would break the no-framework decision (D11).
- Fake an SVG lockup by tracing the PNG: rejected because the brand asset must be the supplied kit file.
