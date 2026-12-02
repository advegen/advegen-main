# UX Spec — Home (`/`)

**Page index:** 01 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** in five seconds, establish who Advegen is, what it does, and where to go next — then get out of the way.
**Metric:** start-screen CTA click-through ≥ 12%; services link ≥ 8%; index/drawer opens ≥ 15% on mobile; bounce < 55%.

## 2. Mental model
**Before:** "Another agency site with a logo wall."
**After:** "A precise studio with a real identity, a visible point of view and one obvious next step."

## 3. Wireframe (text)
1. Desktop frame — 64px left rail, 48px top tape, fluid stage, 48px bottom tape
   - Left rail: logomark index trigger, vertical `ADVEGEN // STRATEGY-LED BRANDING`, Contact
   - Top tape: philosophy line, then a closed `INDEX 05` control at the right edge
   - Stage: editorial cover — kicker/place rule, large `Branding built on strategy.` headline, one lede, Start a project + See the services, a deep-purple brand panel with the reverse logomark, and a five-pillar service index
   - Bottom tape: services ticker with Pause / Play
2. Mobile — 56px bar (logo, theme toggle, `INDEX` button), auto-height philosophy tape that wraps, stacked cover, single-column service index, 48px ticker; the page scrolls
3. Index drawer — deep purple full viewport, five stepped links, secondary links, contact; closed until the visitor asks for it
4. Theme — light or dark, system-aware on first visit, persistent after an explicit toggle; the brand mark swaps to the reverse logo in dark

## 4. Hierarchy
**First:** the headline and the reverse logomark. **One action:** Start a project. The service index and drawer are navigation, not a second CTA. On desktop the frame fills the viewport; on mobile the cover is allowed to scroll.

## 5. Responsive
- **≥ 1200:** two-column cover body; five service columns, the last widened to keep “Omnichannel Marketing” on one line.
- **768–1199:** cover body stacks; the brand panel becomes a horizontal lockup; services fall to two columns with the fifth spanning the row.
- **≤ 767:** rails hide; mobile bar, auto-height tape, 48px ticker, scrolling cover, single-column service list with 18px titles and 12px descriptors.
- **≤ 380:** brand panel tightens to a 64px logomark and 1.05rem channel line.
- **≤ 640 height (desktop):** headline and spacing compress, service index hides.

## 6. States
- Intro: first visit of a session reveals the headline, brand panel, service index, lede and actions in sequence; repeat visits are settled; pointer down skips; reduced motion never plays.
- Index: closed by default on every breakpoint; the top-tape control (desktop) or mobile bar button opens the shared dialog.
- Ticker: animates only when JS is present; Pause/Play toggles `aria-pressed`; hover also pauses; reduced motion leaves a scrollable static list.
- Drawer: opens modally; closes on Close, Escape, backdrop, or link.
- Theme: follows `prefers-color-scheme` until the visitor toggles; the choice persists; `aria-pressed`, label and `theme-color` update together.
- No JS: system theme only, toggle hidden, no ticker animation, no drawer; the mobile bar's `INDEX` control is inert, so the `<noscript>` link row and the visible service index carry navigation.

## 7. Motion
One 1.4s intro at most, once per session, revealing the cover rather than a logo. One linear ticker with a pause control. No scroll reveals, no parallax, no hover lifts. Reduced motion removes both.

## 8. Copy constraints
- The headline is real text: `Branding built on strategy.` Do not add a second tagline beside it.
- Lede ≤ 190 characters, no client claims.
- Philosophy line is verbatim from the Brand Kit.
- The brand-panel line names only the four public channels; the ticker and service index list only services that exist in `services.json`.

## 9. A11y acceptance
One visible H1 (`Branding built on strategy.`) with a visually hidden `Advegen — ` prefix. Landmarks: aside (start rail), aside (brand panel), nav (service index), main, dialog. Service links are real anchors to `/services/#pillar`. Drawer is a native `<dialog>` with a labelled title, focus trapped, Escape to close, and focus returned to the opener. Ticker has a pause control (`aria-pressed`); moved content stops under reduced motion. Focus visible 2px. Contrast AA.

## 10. Risks
- A 100dvh desktop frame can feel like a splash screen. Mitigated by a visible headline, a lede, two actions and a five-pillar index that is always on screen.
- The reverse logomark is raster; it is displayed at ≤ 132px from a 512px source, so it stays sharp. SVG is pending.
- Home carries no footer; mobile relies on the service index, the drawer and the `<noscript>` row. The mobile page scrolls, so none of that is trapped.
