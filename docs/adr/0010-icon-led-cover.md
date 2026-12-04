# ADR-0010: Icon-led home cover

Status: accepted (2026-12-04) · Amends [ADR-0009](0009-editorial-cover-home.md) · Amended by [ADR-0012](0012-scrollable-home-and-motion.md)

Context:
ADR-0009 made the home an editorial cover with a kicker, headline, lede, two actions, a brand panel and a four-pillar service index over a 48 px top tape and bottom ticker. The 2026 Brand Kit pass then replaced the typeset wordmarks with the official reverse lockup and supplied a vector icon. On review the cover still read as a stack of panels: the mark was a small tile inside the brand panel, the index repeated the services page, and the ticker added motion without state. The request was to make the icon dominant and remove everything else.

Decision:
Turn the stage into a single statement on the Deep Purple field.

- The frame becomes two rows: a 48 px utility tape and the stage. The bottom tape, the ticker, and `--tape-bottom` are removed.
- The utility tape is right-aligned and holds only the theme toggle, Start and the three-line menu. The philosophy line is gone.
- The stage is `#2D133D` in both themes. It centres the official reverse icon extracted from the finalized PDF (1991 px source, 240–480 px rendered), a real-text H1 in white with the second line in lilac `#C1A4D2`, and one white Start a project action.
- The cover loses the kicker/place rule, lede, secondary action, cover nav, brand panel, four-pillar service index and keyword ticker. Navigation stays in the rail, mobile bar and the two menus.
- The mobile bar gains `flex-wrap` and an auto first row so 200% text zoom reflows instead of clipping the mark.
- `services.json` drops its `ticker` array and `main.ts` drops the pause logic.

Consequences:
Easy: the first screen has one job and one focal point; the mark is used at a size where the kit artwork actually reads; the CSS and JavaScript lose the ticker, the marquee keyframes and the pause control; the cover is theme-independent, so contrast is stable at 16.5:1 for white and 7.47:1 for lilac.

Hard: the home no longer supplies five crawlable service links above the fold; discovery moves to the three-line menu, Start and the services page. The cover also has no entrance animation, so the boot overlay hands off to a still frame. The icon is still raster until the kit supplies SVG.

Addendum (2026-12-04):
ADR-0012 keeps the cover exactly as decided here, as the first viewport, but reverses two lines above: the page now scrolls into a four-service studio index, the shared CTA band and the footer, and the cover gains a staged entrance after the boot. The cover itself still carries only the icon, the headline and one action.

Alternatives rejected:
- Put the full lockup on the cover: rejected because the horizontal lockup at stage size would put the tagline in competition with the H1 and shrink the mark.
- Keep the four-pillar index under the icon: rejected because it restores the panel stack the review asked to remove and duplicates `/services/`.
- Use a Mist field with the primary icon: rejected because the reverse form on Deep Purple is the kit's strongest lockup and keeps the frame's dark band consistent across themes.
- Keep the ticker as ambient motion: rejected because it does not express state and was the only loop left.
