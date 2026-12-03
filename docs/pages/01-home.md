# 01 Home

**Route:** `/`
**Layout:** `layouts/start.njk`
**Source:** `src/index.njk`
**Title:** Advegen: branding built on strategy

## Intent

The first screen answers three questions without scrolling on a laptop: what Advegen is, what it does, and how to start. It is an editorial cover, not a landing-page stack. The headline is real text, the brand panel is a solid deep-purple field with the reverse logo, and the five-pillar index is the only navigation the cover adds.

## Structure

1. **Rail:** static brand mark, vertical studio line, contact link.
2. **Top tape:** philosophy ticker, theme toggle, Start button, three-line menu.
3. **Cover:** kicker and place rule, headline, one lede, two actions (Start a project, See the services), and a row of links to Meet Advegen, Meet the team, Work and Brandvegen.
4. **Brand panel:** solid purple, reverse logo, channel line.
5. **Service index:** Branding, SEO, AEO and GEO, Content, Omnichannel Marketing, each linked to its section on `/services/`.
6. **Bottom tape:** service vocabulary ticker.

## Behaviour

- The three-line menu is a native `<details>` and works without JavaScript.
- Start is hidden without JavaScript and without `.has-js`; the three-line menu remains.
- The intro animation plays once per session and is skipped under `prefers-reduced-motion`; any pointer press settles it early.
- At 768px and below the rail becomes a mobile bar; the tape collapses to a scrolling row.

## No-JS

The cover nav and the three-line menu are plain links. The Start button and theme toggle are hidden; the system theme applies.
