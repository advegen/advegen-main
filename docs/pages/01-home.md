# 01 Home

**Route:** `/`
**Layout:** `layouts/start.njk`
**Source:** `src/index.njk`
**Title:** Advegen: branding built on strategy

## Intent

The first screen is a single editorial statement: one mark, one line, one action. It answers what Advegen is and how to start without scrolling on a laptop, and it does so with the official reverse icon on a solid Deep Purple field rather than a stack of panels. Navigation stays in the frame; the cover itself adds nothing else.

## Structure

1. **Rail:** static brand mark, vertical studio line, contact link.
2. **Utility tape:** theme toggle, Start button, three-line menu. No philosophy line.
3. **Cover:** solid `#2D133D` stage, the reverse brand icon at up to 480 px, a real-text H1 in white with the second line in lilac, and one action, Start a project.
4. **Mobile bar:** brand mark, theme toggle, Start and the three-line menu at 767 px and below; the rail and utility tape are hidden.

## Behaviour

- The three-line menu is a native `<details>` and works without JavaScript.
- Start is hidden without JavaScript and without `.has-js`; the three-line menu remains.
- On desktop with a fine pointer the Start menu is a movable window: drag the title bar, use the arrow keys, or double-click to snap it back to the bottom-right. Its `KHI HH:MM` clock shows Karachi time, and the position is remembered for the tab.
- The rail and utility tape disappear at 767 px and below; the cover fills the remaining height and the page scrolls only if text zoom needs it.
- The cover is fixed to the Deep Purple field in both themes, so the white and lilac text keep their contrast. The surrounding chrome still follows the theme.
- Short desktop viewports (640 px high or less) cap the icon so the statement and action stay visible. Landscape phones hide the vertical axis label and shrink the icon.
- On fine pointers the cover icon tilts up to 2.6° toward the pointer and the Start a project button pulls up to 6 x 4 px toward it. Both are off for coarse pointers and reduced motion.
- The home usually has no scroll range, so the scroll-progress hairline stays hidden here; it appears on the inner pages.

## No-JS

The cover is plain text and a link. The Start button and theme toggle are hidden; the system theme applies.

## Removed from the cover

The cover no longer carries the kicker/place rule, lede, secondary "See the services" action, four-pillar service index, brand panel, or bottom keyword ticker. Those routes are reachable from the three-line menu and the Start menu, and the services page owns the pillar detail.
