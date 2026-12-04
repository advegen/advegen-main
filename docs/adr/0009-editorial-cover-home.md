# ADR-0009: Editorial cover home with an on-demand index

Status: accepted (2026-12-02) · Amends [ADR-0008](0008-start-screen-ui.md) · Amended by [ADR-0010](0010-icon-led-cover.md)

Context:
The Start Screen shipped with a 280px right-hand stairs rail that kept the site index permanently visible on desktop. In review it read as "the index is always open": the home page competed with its own navigation and felt closer to a template than a studio. The brief asked for a richer interface and an index the visitor chooses to open, without abandoning the flat hairline system, the `0px` radius, the Brand Kit palette or the shared drawer.

Decision:
Keep the four-sided frame and the shared `<dialog>` index, but replace the right rail and centred lockup with an editorial cover.

- The home grid becomes `64px / 1fr` columns and `48px / 1fr / 48px` rows. The left rail keeps the logomark trigger, the vertical axis label and Contact.
- The top tape carries the Brand Kit philosophy line and a closed `INDEX 05` control at its right edge. On mobile the index lives in the 56px bar as a bordered `INDEX` button. Both open the same native dialog.
- The stage holds a `.cover`: a kicker/place rule, a real-text H1 (`Branding built on strategy.`), one lede, two actions, a deep-purple brand panel with the reverse logomark and the four public channels, and a five-pillar service index generated from `services.json`.
- The desktop frame stays `100dvh` and does not scroll; below 768px the frame becomes an auto-height, scrolling cover so nothing is trapped.
- The intro reveals the headline, brand panel, service index, lede and actions in sequence instead of a logo lockup.
- `.stairs` / `.stair` styles remain for the drawer and the inner-page trigger. The `.stairs-rail`, `.stairs-status` and `--stairs-rail` token are deleted.

Consequences:
Easy: the home page now leads with a point of view; the index is available but out of the way; the service index gives five crawlable internal links above the fold; the change is confined to `layouts/start.njk`, `frame.css`, `tokens.css` and the preload hint. No new dependencies.

Hard: the headline is no longer an image, so its type must be maintained in CSS; the reverse logomark is still raster (ADR-0006); the desktop `100dvh` frame still behaves like a start screen, which is accepted because the cover now carries enough content and the mobile layout scrolls. The docs, screenshots and the Start Screen description in `README.md` must track this layout.

Alternatives rejected:
- Keep the stairs rail and restyle it: rejected because the always-visible index was the complaint.
- Move the index into a conventional top navigation bar: rejected because it abandons the frame and duplicates the drawer.
- Use an accordion or off-canvas panel instead of `<dialog>`: rejected because native focus trapping, Escape and top-layer behaviour already work.
- Rebuild the home as a long editorial scroll: rejected because the brief still wants a start screen, only a more considered one.

Addendum (December 2026):
The five-pillar index described above was later regrouped into four service pillars (branding, brand visibility, brand management, brand marketing) with content marketing on a separate map. The home index is now four equal columns and the services page leads with a scorecard table. The frame, cover and navigation decisions in this ADR still hold. See [../pages/04-services.md](../pages/04-services.md).

Addendum (4 December 2026):
[ADR-0010](0010-icon-led-cover.md) supersedes the cover body. The kicker, lede, secondary action, cover nav, brand panel, four-pillar index and bottom ticker are removed; the stage is now one reverse icon, one headline and one action. The two-row frame, rail, mobile bar and shared menus remain.
