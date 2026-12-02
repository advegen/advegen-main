# UX Spec — Home (`/`)

**Page index:** 01 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** in five seconds, establish who Advegen is, what it does, and where to go next — then get out of the way.
**Metric:** start-screen CTA click-through ≥ 12%; services link ≥ 8%; index/drawer opens ≥ 15% on mobile; bounce < 55%.

## 2. Mental model
**Before:** "Another agency site with a logo wall."
**After:** "A precise studio with a real identity, a clear index and one obvious next step."

## 3. Wireframe (text)
1. Desktop frame — 64px left rail, 48px top tape, centre stage, 48px bottom tape, 280px right stairs rail
   - Left rail: index trigger, vertical `ADVEGEN // STRATEGY-LED BRANDING`, Contact
   - Top tape: philosophy line, static
   - Centre: primary lockup, one lede, Start a project + See the services
   - Bottom tape: services ticker with Pause / Play
   - Right rail: `INDEX 05`, five stepped links, status
2. Mobile — 56px bar (logo, INDEX), 40px philosophy tape, centre, 44px ticker
3. Index drawer — deep purple full viewport, five steps, secondary links, contact

## 4. Hierarchy
**First:** the Advegen lockup. **One action:** Start a project. The index is navigation, not a second CTA. Nothing scrolls on desktop; the frame is the page.

## 5. Responsive
- **≤ 1023:** right rail 240px, final step offset 96px.
- **≤ 767:** rails hide; mobile bar, 40/44px tapes, 16px drawer steps.
- **≤ 640 height (desktop):** lockup and spacing compress.

## 6. States
- Intro: first visit of a session plays a 1.4s line/reveal; repeat visits are settled; pointer down skips; reduced motion never plays.
- Ticker: animates only when JS is present; Pause/Play toggles `aria-pressed`; hover also pauses; reduced motion leaves a scrollable static list.
- Drawer: closed by default; opens modally; closes on Close, Escape, backdrop, or link.
- No JS: no ticker animation, no drawer; desktop stairs and the `<noscript>` link row still navigate.

## 7. Motion
One 1.4s intro at most, once per session. One linear ticker with a pause control. No scroll reveals, no parallax, no hover lifts. Reduced motion removes both.

## 8. Copy constraints
- The lockup already contains "Branding built on strategy"; do not repeat it as a separate line.
- Lede ≤ 190 characters, no client claims.
- Philosophy line is verbatim from the Brand Kit.
- Ticker lists only services that exist in `services.json`.

## 9. A11y acceptance
One H1, visually hidden, with the lockup image carrying `alt="Advegen"`. Landmarks: header (mobile bar), aside ×2, main, dialog. Desktop stairs are real links with `aria-current`. Drawer is a native `<dialog>` with a labelled title, focus trapped, Escape to close. Ticker has a pause control (`aria-pressed`); moved content stops under reduced motion. Focus visible 2px. Contrast AA.

## 10. Risks
- A 100dvh frame can feel like a splash screen. Mitigated by a visible lede, two actions, and an always-visible index on desktop.
- The raster lockup may soften at 360px. It is 1006px wide, more than 2× the display size; SVG pending.
- Home carries no footer; mobile relies on the drawer. The `<noscript>` row covers the no-JS case.
