# Page Doc — Services (`/services/`)

**Page index:** 02 · **Template:** `src/services.njk` · **Data:** `src/_data/services.json`
**Last verified:** 2026-12-02
**Screenshots:** [desktop](../screenshots/services.png) · [mobile](../screenshots/services-mobile.png) · [tree](../screenshots/services-tree.png) · [tree dark](../screenshots/services-tree-dark.png) · [tree mobile](../screenshots/services-tree-mobile.png)

## 1. Purpose
Explain what Advegen sells, how each service works, and what a client receives — without inventing proof or promising rankings.

## 2. Audience & entry points
Founders comparing agencies; marketing leads who need scope language; visitors from the home service cards or search for "branding agency Pakistan" / "SEO agency Pakistan".

## 3. Content source
| Claim | Source |
|---|---|
| Core offer: SEO (+AEO/GEO), Content, Branding | D4 |
| Strategy across all channels; omnichannel marketing | D4 |
| Five pillars | Build guide's 3–5 rule + D4 |
| Process (Discovery → Strategy → Execution → Refinement) | Build guide §4 |
| Engagement models | Company Profile |
| Four-step process language | Company Profile + build guide |

The Company Profile's seven legacy service areas are **not** used (D4 supersedes them).

## 4. Structure
Intro → hierarchy tree → rooted Content and Omnichannel trees → five pillar sections → strategy band → process → engagement models → tools → CTA.

## 5. Components used
`.page-intro`, `.breadcrumbs`, `.service-tree`, `.tree-root`, `.tree-branches`, `.tree-branch`, `.tree-leaves`, `.tree-forest`, `.tree-standalone`, `.pillar`, `.pillar-head` (sticky), `.pillar-body`, `.deliverables`, `.split`, `.process-step`, `.row-list`, `.cta-band`.

## 6. Data contract
`services.json`:
```
pillars[]: { id, number, title, short, summary, problem, work, deliverables[], outcome }
tree:      { title, body,
             root:  { title, summary, branches[]: { title, summary, href, leaves[] } },
             trees[]: { title, summary, href, branches[]: { title, leaves[] } } }
strategy:  { title, body }
process[]: { number, title, body }
engagements[]: { number, title, body }
stack:     { strategy, growth, architecture }
```

## 7. States
Branches use native `<details open>` with an accessible expanded state; the default is open, so leaves are always in the document. Deep-link anchors (`#branding`, `#seo`, `#aeo-geo`, `#content`, `#omnichannel`, `#strategy`, `#tree`) are stable and used by the home page and Start menu. A hidden `#social` anchor keeps pre-rename links working.

## 8. Accessibility
- H1 once; H2 for the hierarchy; H3 for the root and each standalone tree; H2 per pillar; H3 for the four blocks.
- `<summary>` is a native disclosure with keyboard support and an accessible expanded state; branch titles remain links.
- Sticky headings do not trap focus.
- Lists used for deliverables and engagement models.
- All text ≥ AA contrast on white and mist.

## 9. Performance
No images. Text-only page; LCP is the H1. CSS shared bundle only; no page-specific JS.

## 10. SEO / AEO
- Title: `Services — Branding, SEO, AEO/GEO, Content, Omnichannel | Advegen` (65 characters)
- JSON-LD: `Service` with `hasOfferCatalog` listing all five services with URLs.
- Answer-first structure (problem → work → outcome) supports snippet extraction.
- Internal links: `/contact/`, `/work/`, home via breadcrumb.

## 11. Open items
- Pricing bands are intentionally absent; decide whether to publish "from" bands.
- Case-study links per pillar once real work is publishable.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build, five pillars + strategy layer |
| 2026-12-02 | Added sixth "Strategy" card and hidden H2 to complete the grid and heading order |
| 2026-12-02 | Replaced the flat at-a-glance grid with a Branding-rooted hierarchy tree and separate Content and Omnichannel trees |
