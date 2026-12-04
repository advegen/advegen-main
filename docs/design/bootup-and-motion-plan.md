# Logo bootup and crisp motion plan

**Status:** implemented on 3 December 2026, with the differences recorded in section 2.5. The PNG clip reveal shipped; the SVG line draw remains an option. Updated 4 December 2026 for the cover entrance, animated Start close, menu and index staggers and the scroll cue.
**Baseline:** 3 December 2026, after the full-screen index, the bottom Start panel and the single-scroll home fix. The home scrolls beyond the cover since ADR-0012.

## 1. What already moves

| Layer | State today |
|---|---|
| Home boot | `partials/boot.njk` runs a 1.1 s flat sequence once per tab session, then hands off to the cover entrance |
| Page changes | Cross-document View Transitions: old root fades 160 ms, new root rises 4 px and fades 220 ms |
| Scroll | One IntersectionObserver rise, translate only, 16 px; content already on screen is settled at load, so nothing shifts while it is read; the home index rows settle with 45 ms steps |
| Menus | Full-screen index drops its panel 4 px and rises its rows 8 px with 20 ms steps in 240 ms; Start opens from the bottom right in 140 ms with 6 px row steps at 18 ms, closes with a 160 ms fade and 6 px drop before `dialog.close()` at 180 ms, then drags by its title bar on fine pointers; the list scrolls inside the panel |
| Feedback | Buttons press down 1 px and drift toward a fine pointer; links and rows invert; the cover icon tilts toward the pointer; a progress hairline tracks scroll; a 2400 ms cue loops down the cover until it is scrolled |
| Reduced motion | Every duration collapses, view transitions stop, the intro is skipped, content stays fully visible |

The gap is not a lack of effects. It is that no moment belongs to the mark itself, and several small interactions still use generic web defaults. The plan adds one authored brand moment and tightens the vocabulary around it.

## 2. The bootup concept

A flat, silent, 900 ms startup on the home route, first visit per tab session only. It reads as the site switching on, not as a loading screen.

### 2.1 Sequence

| Time | Event | Technique |
|---|---|---|
| 0 ms | Surface paints in `#43225E` or `--surface`; a single 1 px hairline runs down the left edge and across the top | Two pseudo-elements scaling from 0 to full, `transform-origin: top left` |
| 120 ms | The Advegen monogram reveals left to right inside a 1 px frame | `clip-path: inset(0 100% 0 0)` to `inset(0)`, 280 ms, `steps`-free linear-out |
| 400 ms | The wordmark `Advegen` sets on a baseline rule that extends from the mark | 1 px rule scales X; text rises 4 px and settles in 140 ms |
| 560 ms | The frame expands to the viewport edges and the boot layer disappears | `clip-path` inset animation on the overlay; the page is already painted underneath |
| 760 ms | The top tape hairline and the boot hairline sit on the same line, so the handoff does not jump | The overlay aligns to `--tape-top` and the top bar height |
| 900 ms | Overlay is removed from the layout and from the accessibility tree | `display: none`, node kept or deleted |

No spinner, no percentage, no fake progress, no sound. If the font has not loaded, the wordmark uses the metric-compatible fallback and never swaps mid-sequence above the fold.

### 2.2 Assets

The Brand Kit supplies PNG marks only. Two options, in order:

1. **Commission or trace an SVG monogram.** Then the reveal can be a true line draw: `stroke-dasharray` and `stroke-dashoffset` on two paths, outer chevron then inner cut. Crisp at every density, about 1 KB inline.
2. **PNG clip reveal until the SVG exists.** Use `logo-reverse-512.png` inside a frame and animate `clip-path` and `translate`. Flat and acceptable, but it reveals a picture rather than drawing a line.

Do not redraw or reinterpret the mark. If an SVG cannot be traced faithfully from the supplied art, use option 2.

### 2.3 Trigger and skip rules

- Run only on `/` and only when `sessionStorage["advegen-boot"]` is absent.
- Set the flag before the first frame so a reload in the same tab skips it.
- Skip entirely when `prefers-reduced-motion: reduce`, when `?noboot` is present, and when the tab has already played it. No-JS is handled by the CSS timeline: the overlay fades itself out and is never focusable.
- Any pointer or key event during the sequence removes the overlay immediately.
- The overlay is `aria-hidden="true"`, has no focusable children and does not trap focus. The skip link and `<main>` keep their normal order.
- No blocking script is used. The overlay is server-rendered on `/`, the CSS timeline starts at first paint, and `main.ts` only removes the node, sets the session flag and handles input. The overlay is `pointer-events: none`, so it never blocks a click.

### 2.5 What shipped

| Time | Applied |
|---|---|
| 0 to 260 ms | A 1 px lilac rule scales from the left inside a 26 rem lockup |
| 140 to 660 ms | The reverse lockup (mark, wordmark and lilac tagline) fades in with a 6 px rise |
| 900 to 1100 ms | The overlay fades out; `main.ts` removes it at 1300 ms at the latest |

On 4 December 2026 the separate mark, wordmark and descriptor were replaced by the finalized horizontal reverse lockup from the 2026 brand kit, so the tagline is now the official "Branding built on strategy." Slow and save-data connections skip the overlay outright. The scrollbar gutter is painted dark while the overlay is on screen, so the fixed panel never leaves a light strip at the right edge. When the overlay is removed, `main.ts` adds `cover-ready`; the icon, headline, action and scroll cue then rise 14 px and fade in over 480 to 520 ms with 60 ms steps. A skipped boot and a no-JS load add the class immediately, so the handoff is never a still frame.

### 2.4 Performance rules

- Animate `transform` and `clip-path` only; never width, height, top or left.
- Total added CSS target: under 2.5 KB minified; added JS under 0.8 KB gzip.
- No new request for the mark: reuse the existing 512 px PNG or inline the SVG.
- Hard cap 900 ms. The reveal must be skippable and must not block input.
- Measure LCP with and without the boot. If first-visit LCP moves by more than 100 ms on a mid-range Android profile, cut the sequence to 600 ms or drop the overlay.

## 3. Crisp motion system

"Crisp" means fast, exact and readable. No springs, overshoot, blur, glow or long ambient fades. Motion confirms a change; it does not perform.

### 3.1 Tokens

| Token | Value | Use |
|---|---|---|
| `--snap` | 90 ms `cubic-bezier(0.2, 0.8, 0.2, 1)` | Press, toggle, focus ring |
| `--set` | 140 ms `cubic-bezier(0.16, 1, 0.3, 1)` | Menus, rows, link rules |
| `--page` | 220 ms `cubic-bezier(0.16, 1, 0.3, 1)` | View transition enter |
| `--rule` | 1 px | Every moving line; never 2 px except focus |

Existing `--dur-1` to `--dur-4` stay for compatibility; new work uses the semantic names above.

### 3.2 Interaction recipes

| Element | Motion | Notes |
|---|---|---|
| Text link | 1 px underline grows from left in 140 ms; on leave it retracts to the right | Implement with a pseudo-element `scaleX`, not `background-size`, so it never rounds |
| Primary button | Fill inverts in 90 ms; label and arrow move down 1 px on press; on fine pointers the button drifts up to 6 x 4 px toward the pointer | No colour fade longer than 90 ms; the drift is pointer-only and removed on leave |
| Full-screen index rows | Panel drops 4 px; rows rise 8 px with a 20 ms stagger, 240 ms total | Stagger only on open, never on close |
| Start rows | 6 px rise, 18 ms stagger, 220 ms total | The panel opens in 140 ms from the bottom-right, closes with a 160 ms fade and 6 px drop before `dialog.close()` at 180 ms, and can then be dragged by its title bar |
| Cover entrance | Icon, headline, action and cue rise 14 px and fade with 60 ms steps, 480 to 520 ms | Starts when `.cover-ready` lands after the boot; immediate on repeat and no-JS |
| Home index rows | 0.75rem rise into place, 45 ms steps | Reuses the one IntersectionObserver, settled at load if already visible |
| Scroll cue | 1 px line, bright segment travels down over 2400 ms | Pauses when scrolled away; static under reduced motion and hidden on short viewports |
| Cover icon | Up to 2.6° tilt on each axis inside a 1200 px perspective, 260 ms settle | Fine pointers and no reduced motion only |
| Scroll progress | 2 px hairline, `scaleX` from a passive, rAF-throttled scroll listener | No transition; it reports position rather than animating |
| Theme toggle | Colours swap instantly; the toggle border flashes to `--accent-ink` for 120 ms | A cross-fade of the whole page reads muddy in dark mode |
| Nav current page | Static fill; no pulse | The row is already marked |
| Form field | Border darkens in 90 ms; error border and message appear without slide | Errors must not animate away from focus |
| Ticker | Linear loop, pauses on hover, focus and the control | 1 px rules, no easing |
| Page change | 160 ms out, 220 ms in, 4 px rise | Keep the top bar and tape stable |
| Scroll reveal | 12 px translate, 1 px rule draw, no opacity | Text never sits at partial opacity |

### 3.3 The handoff

The boot overlay's hairline and the home tape hairline share a coordinate. When the overlay clips away, the tape must already be in place. That is what makes the sequence feel authored rather than decorative. The existing `.is-intro` sequence is replaced by the boot on the home route; running both would double the entrance and slow the first read.

### 3.4 What not to add

- No letter-by-letter typing of headings.
- No parallax on text and no tilt on cards. The cover icon may tilt and primary buttons may drift toward a fine pointer; nothing else does.
- No custom cursor image. The operating system pointer stays visible. A 420 ms square click ink marks activation at pointer-down, is limited to non-coarse pointers and reduced-motion off, and never replaces the cursor.
- No loading percentage or artificial delay.
- No animation on the logo in the top bar during navigation; the mark stays still and lets the page move.
- No motion on the home index rows beyond one settle as the section enters, plus hover and focus. No looping motion there.

## 4. Phases

| Phase | Scope | Exit criteria |
|---|---|---|
| **B0. Decide the asset** | Trace or commission an SVG monogram, or confirm the PNG clip path | The mark is exact, one file, under 2 KB inline |
| **B1. Boot layer** | `boot.js` gate, overlay markup, CSS timeline, session flag, skip rules | Implemented: `partials/boot.njk`, `vision.css`, `main.ts`; first visit plays in about 1.1 s; reload, no-JS and reduced motion show no lasting overlay |
| **B2. Crisp pass** | Link rules, press states, index and Start stagger, theme snap, form states | Every interaction responds within 90 ms; no layout shift |
| **B3. Transition tuning** | View transition timing, shared hairline alignment, scroll reveal distances | No flash, no double entrance, no scroll jump |
| **B4. Measure and prune** | Lighthouse, trace, axe, 4x CPU throttle, 320 px and 1440 px | Budgets in section 2.4 hold; remove any effect that fails |

## 5. Verification checklist

- `npm run check`, `html-validate`, `npx tsc --noEmit`.
- axe: zero violations on all nine routes, with the boot layer present and removed.
- No-JS: no overlay, no hidden content, full navigation.
- Reduced motion: no boot, no stagger, no view transition, no cover entrance, no cue movement, instant menu close.
- Home scroll: cover exactly the first viewport at 1440x900 and 390x844, `#studio` at the next boundary, sticky rail in place, no horizontal overflow.
- Menus: Start close fades before `dialog.close()`, reopen cancels the pending timer, and Escape still returns focus. Both staggers run on open only.
- Session: boot once, skip on reload, skip on back/forward, `?noboot` works.
- Input: any key or pointer during boot reaches the page immediately.
- Layout: no horizontal overflow at 320, 390, 768, 1440; CLS 0.
- Screen reader: the overlay is not announced and focus starts at the skip link.
- Brand guard: only Brand Kit values, no gradients, shadows, glow, em dash or invented proof.

## 6. Open questions

1. Is a boot on every new tab acceptable, or should it be once per browser day?
2. Does the Brand Kit permit the wordmark to be set in League Spartan beside the monogram, or must the supplied lockup be used as one image?
3. Should the boot also run on `/brandvegen/` when it becomes a separate cohort site?
4. Is a 900 ms first impression worth the LCP trade, or should the overlay be 600 ms with the page already visible behind it?

Each answer changes timing, not structure. The phases hold either way.
