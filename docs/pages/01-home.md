# 01 Home

**Route:** `/`
**Layout:** `layouts/start.njk`
**Source:** `src/index.njk`
**Title:** Advegen: branding built on strategy

## Intent

The first screen is a single editorial statement: one mark, one line, one action. It answers what Advegen is and how to start without scrolling on a laptop, and it does so with the official reverse icon on a solid Deep Purple field rather than a stack of panels. The page then continues below the fold into a compact studio index, so a visitor who keeps scrolling sees what the studio does without leaving the home. Navigation stays in the frame; the cover itself still adds nothing else.

## Structure

1. **Rail:** static brand mark, vertical studio line, contact link. It is sticky (`top: 0`, `100dvh`), so it stays on screen while the home scrolls.
2. **Utility tape:** theme toggle, Start button, three-line menu. No philosophy line.
3. **Cover:** solid `#2D133D` stage, the reverse brand icon at up to 480 px, a real-text H1 in white with the second line in lilac, one action (Start a project), and a lilac `SCROLL` cue at the lower right that links to `#studio`.
4. **Studio index** (`#studio`, `.home-index`, Mist field): the label "The studio", the heading "Four brand services. One system.", the services intro, and four rows generated from `services.pillars`. Each row carries its number, icon, name, note and arrow and links to `/services/#id`. A foot row adds All services and Selected work.
5. **CTA band and footer:** the shared partials, so the home ends like every inner page.
6. **Mobile bar:** brand mark, theme toggle, Start and the three-line menu at 767 px and below; the rail and utility tape are hidden.

The cover is exactly the first viewport: `calc(100dvh - var(--tape-top))` on desktop and `calc(100dvh - 56px - safe-area)` on phone. `#studio` starts at the next viewport boundary.

## Behaviour

- The page scrolls normally. The rail is sticky for the full scroll. The generic `section[id]` scroll margin lives in the pages layer, so `pages.css` sets `.start-body .home-index { scroll-margin-top: 0 }`; the cue then lands the index exactly at the top.
- After the boot overlay leaves, `main.ts` adds `.cover-ready`. The icon, headline, action and cue rise 14 px and fade in over 480 to 520 ms with 60 ms steps. Repeat visits, no boot and no-JS add the class at once.
- The four index rows use the single IntersectionObserver reveal. They sit 0.75rem low under `.reveal-js` and settle with 45 ms steps when the section enters; rows already on screen are settled at load.
- The three-line menu is a native `<details>` and works without JavaScript. Its panel drops 4 px and its rows rise 8 px, staggered 20 ms.
- Start is hidden without JavaScript and without `.has-js`; the three-line menu remains. Start opens in 140 ms with 18 ms row steps. Every close path adds `is-closing`, `dialog-out` fades and drops the window 6 px over 160 ms, and `dialog.close()` runs after 180 ms. Reduced motion closes immediately.
- On desktop with a fine pointer the Start menu is a movable window: drag the title bar, use the arrow keys, or double-click to snap it back to the bottom-right. Its `KHI HH:MM` clock shows Karachi time, and the position is remembered for the tab.
- The rail and utility tape disappear at 767 px and below; the cover fills the remaining height, the cue centres, and the index stacks with its note on a second line.
- The cover is fixed to the Deep Purple field in both themes, so the white and lilac text keep their contrast. The surrounding chrome and the index follow the theme.
- Short desktop viewports (640 px high or less) cap the icon and hide the cue, so the statement and action stay visible. Landscape phones hide the vertical axis label and shrink the icon.
- On fine pointers the cover icon tilts up to 2.6° toward the pointer and the Start a project button pulls up to 6 x 4 px toward it. Both are off for coarse pointers and reduced motion.
- The home now has a scroll range, so the 2 px scroll-progress hairline appears here as well as on the inner pages.
- The cue line loops a short bright segment down over 2400 ms. Under reduced motion the segment stays static.

## No-JS

The cover is plain text and a link, the cue is a normal anchor, and the full index, CTA and footer are server-rendered. The Start button and theme toggle are hidden; the system theme applies. The cover entrance and reveal offsets are CSS-gated and never hide content.

## Removed from the cover

The cover no longer carries the kicker/place rule, lede, secondary "See the services" action, the old stepped service index, brand panel, or bottom keyword ticker. The new studio index sits below the fold instead of inside the cover, and the services page owns the pillar detail.
