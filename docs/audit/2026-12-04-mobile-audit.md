# Mobile reflow audit, 4 December 2026

**Status:** implemented and deployed to the Pages mirror on 4 December 2026
(source `f25aaf0`, mirror `92a2848`; Pages run 47375153417 succeeded).

Build audited: `b3e272a` plus the fixes below, served from `_site` at
`http://127.0.0.1:4173`, Chrome 152 with CDP mobile emulation.

## Scope

Fifteen routes at six viewports: 320x568, 360x640, 390x844, 414x896,
768x1024 and 844x390 (landscape phone). At every width below 768 px the same
route was scanned twice, once at default text and once with the root at 32 px
(the 200% text-size case required by WCAG 1.4.4). That is 150 page states, plus
the Start dialog, the three-line menu, the contact form with a temporary local
access key, and a touch-target pass over both bars.

Each state was checked for three things: document `scrollWidth` against
`clientWidth`, every visible descendant's bounding box against the viewport,
and unclipped overflow with an ancestor walk that ignores content inside
`overflow-x` clipping or fixed containers (so the off-screen honeypot and the
closed menu did not produce false positives).

## What was wrong

The pass fixed defects across seven routes. They fall into five groups.

### Reflow at large text

| # | Route | Symptom at 200% text |
|---|---|---|
| M-01 | `/services/` | Scorecard stat strip ran to 481 px in a 390 px viewport |
| M-02 | `/contact/` | Form rows measured 248 px inside a 228 px form; the implicit grid column was sized by the select's min-content |
| M-03 | `/services/`, `/work/` | CTA band overflowed by 4 px from button min-content |
| M-04 | `/services/` | Pillar track expanded to 316 px because "Management" could not shrink |
| M-05 | `/services/` | Scorecard branch links stayed 178 px wide inside a 70 px cell (anonymous flex items ignore `max-width`) |
| M-06 | `/team/` | Team cards forced the page to 416, 512 and 552 px |
| M-07 | `/work/` | Case cards forced the page to 334 to 374 px |
| M-08 | `/thanks/` | The phone number could not wrap and pushed past the viewport |
| M-09 | `/contact/` | The WhatsApp fallback button reached 365 px at 320 and 360 px |

The root cause was the same in most cases: a grid or flex track defaulting to
`auto`, which resolves to min-content and refuses to shrink below the longest
unbreakable word, with `min-width: auto` blocking `max-width: 100%` on flex
items. The fixes are explicit `minmax(0, 1fr)` tracks, `min-width: 0` on card
children, `max-width` plus tighter inline padding on buttons, and one global
`overflow-wrap: break-word` as a last resort for a single word that genuinely
cannot fit. Nothing is hidden or clipped.

### Service index

At 320 px and 200% text "Brand Management" and "Brand Marketing" overlapped
inside the fixed two-column index, because the links were `inline-flex` and
could not wrap. At 390 px normal the five entries left an empty sixth cell with
a lighter background.

The index is now an auto-fit grid of `minmax(min(100%, 7.5rem), 1fr)` with
1 px gaps drawn as a background hairline, the links are block-level with
normal wrapping, and the last entry spans the final row.

### Sticky header and touch targets

The mobile icon controls were sized in rem, so at 200% text the theme toggle
and menu trigger became 88 px and the bar stacked one control per line,
reaching 296 to 830 px tall. Fixed 44 px targets keep the bar at 62 to 71 px at
390 px and 200%; only at 320 to 360 px with 200% text does it wrap to a second
row, which is expected at that effective width.

The bar is also a wrapping flex row with a safe-area-aware minimum height.
The Start dialog close control stays visually 32 px with a 44 px `::after` hit
area.

### Forms

The intent selector was a four-option radio group in a three-column track, so
one option stranded on its own row and "Brandvegen cohort" clipped at 390 px.
On phones the four intents are now full-width rows with hairline separators,
and the submit button spans the form.

### Home cover

The `SCROLL` cue was absolutely positioned against the bottom of the cover. At
200% text the hero grew taller than the cover's minimum height, and the cue
landed on top of "Start a project". On phones the cue is now in flow under the
action; short viewports still hide it.

Two smaller typographic fixes: the pullquote gets `hyphens: auto`, which stops
the mid-word emergency break on "perception" (at 320 px and 200% "Understand"
still has to break, because even its hyphenated fragment does not fit, but
nothing overflows), and body text gets `overflow-wrap: break-word` so a single
long token can never open a horizontal scrollbar.

## The applied changes

| File | Change |
|---|---|
| `base.css` | `body { overflow-wrap: break-word }`; `h1,h2,h3` break-word; short pages keep the footer at the viewport bottom with a flex column body |
| `components.css` | `.form` is one `minmax(0,1fr)` column; mobile intent rows; full-width form submit; CTA and panel buttons shrink and wrap; pullquote hyphenation |
| `frame.css` | wrapping mobile bar; fixed 44 px icon targets; safe-area height; cover scroll cue in flow; short-cover cue hidden |
| `pages.css` | scorecard stat grid; auto-fit service index with hairline gaps and a full-width last row; inline-block scorecard links; single-column team, case and pillar tracks with `min-width: 0`; auto-fit team mentions |

The phone-number `white-space: nowrap` rule was removed so the number wraps at
its spaces instead of overflowing.

## Verification

- Overflow matrix: 150 page states, `done, issues: 0`. No document horizontal
  scroll and no unclipped visible descendant outside the viewport.
- Touch targets: logo, theme toggle, Start and menu trigger all 44 px or more
  on both bars; the remaining sub-40 px heights are inline text links inside
  paragraphs, which are exempt.
- Start dialog at 320x568: 304x552, list 473 px client over 785 px scroll,
  footer reachable, close 32x32 with a 44 px hit area, focus on close, Escape
  returns focus to the trigger.
- Three-line menu opens inside the viewport, moves focus to its first link and
  keeps the trigger usable.
- At 390 px with 200% text the public bar is 62 px, `overflowX` is 0 and page
  headings stay inside the container.
- `npm run check`: brand guard, production build and `html-validate` all pass.
  Minified CSS is 65.99 KB (12.6 KB gzip), still under the 66 KB budget.

## Screenshots

The phone gallery was recaptured at 390x844: `home-mobile.png`,
`services-mobile.png`, `team-mobile.png`, `contact-mobile.png`,
`menu-mobile.png` and `start-menu-mobile.png`.

## Reproduce

```bash
cd /data/Advegen-Website-Main
npm run build
python3 -m http.server 4173 -d _site
# headless Chrome with --remote-debugging-port=9222
```

Drive Chrome over CDP: set
`Emulation.setDeviceMetricsOverride { width, height, deviceScaleFactor: 2, mobile: true }`,
navigate, then set `document.documentElement.style.fontSize = "32px"` for the
200% pass. Compare `document.documentElement.scrollWidth` with `clientWidth`.
