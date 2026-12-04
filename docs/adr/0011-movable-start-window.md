# ADR-0011: Movable Start window and desktop flourishes

Status: accepted (2026-12-04) · Extends [ADR-0008](0008-start-screen-ui.md) and [ADR-0010](0010-icon-led-cover.md)

Context:
After the icon-led cover shipped, the home read as a finished page but a still one. The Start menu opened in a fixed bottom-right corner and behaved like a modal sheet rather than the desktop window its title bar imitates; long pages had no sense of position; and the only pointer feedback was a hover colour and a 1 px press. The request was to make the Start menu movable across the site and to add a few restrained flourishes so the frame feels like a working desktop rather than a PDF. The constraints did not change: flat geometry, `0px` radius, 1 px hairlines, no gradients, shadows or glow, transform/opacity motion only, and a full reduced-motion and no-JS fallback.

Decision:
Treat the Start menu as a window and add four small state-bearing flourishes around it.

- **Movable window.** On `min-width: 768px` with `(hover: hover) and (pointer: fine)`, the title bar is the drag handle. Pointer down settles the current rectangle into numbers, `setPointerCapture` tracks the pointer, and every move clamps the window inside an 8 px viewport margin. The position is written to `sessionStorage["advegen-start-pos"]` and restored on reopen, reload and same-tab navigation. Double-clicking the title bar snaps the window back to its default bottom-right corner.
- **Keyboard movement.** The same title bar becomes a `tabindex="0"` control on draggable viewports. Arrow keys nudge the window 16 px, Shift plus arrow 48 px, and the position is remembered. On coarse pointers and below 768 px the handle loses its tab stop, the stored position is ignored, and the menu returns to its anchored full-width placement.
- **Karachi clock.** The title bar carries a `KHI HH:MM` readout formatted with `Intl.DateTimeFormat` in `Asia/Karachi`, refreshed every 15 seconds. It is `aria-hidden`, decorative and hidden without JavaScript and below 360 px.
- **Scroll progress.** A 2 px `--accent-ink` hairline is fixed to the top of the viewport on every scrollable page, scaled with `scaleX` from a passive scroll listener inside `requestAnimationFrame`. It is hidden when the document does not scroll, absent without JavaScript, and static under reduced motion.
- **Magnetic actions and cover tilt.** Primary `.btn` elements translate up to 6 px horizontally and 4 px vertically toward a fine pointer, and the cover icon tilts up to about 2.6° on each axis inside a 1200 px perspective. Both run only on fine pointers with reduced motion off, and both are removed on `pointerleave` or `blur`.

Consequences:
Easy: the Start menu now behaves the way its chrome promises; the clock and progress line express state without adding content or chrome; the flourishes are pointer-only, transform-only and cheap, and they leave touch, keyboard and reduced-motion visitors with the same static page. No new dependency, markup weight or colour is introduced.

Hard: the title bar is a second tab stop inside the dialog, so the focus trap now includes it; the stored position must be ignored on small or coarse-pointer viewports or the full-width mobile menu breaks; and the scroll listener must stay passive and frame-throttled so it does not regress scroll performance. The magnetic and tilt effects reverse an earlier "no magnetic links, no tilt" note in the bootup plan, now limited to primary buttons and the cover icon rather than cards or text.

Alternatives rejected:
- Persist the window in `localStorage`: rejected because a position chosen on a 1440 px screen is wrong on the next visit from a phone or a smaller laptop, and a session lifetime matches "I moved this while working".
- Make the whole menu draggable: rejected because it conflicts with row clicks, scrolling and text selection; the title bar is the conventional handle.
- Let the position be free-form: rejected because an off-screen window is unrecoverable without a reset; the 8 px clamp and double-click snap keep it reachable.
- Animate scroll progress, the clock or the tilt continuously: rejected because they are state readouts, not loops, and the brand motion rules forbid ambient motion that does not express state.
- A custom cursor or glow to signal interactivity: rejected again; the earlier pointer was removed as annoying and the flat system has no glow.
