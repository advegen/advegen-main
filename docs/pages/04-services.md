# 04 Services

**Route:** `/services/`
**Layout:** `layouts/base.njk`
**Source:** `src/services.njk`
**Data:** `src/_data/services.json`
**Title:** Services: branding, visibility, management and marketing | Advegen

## Intent

Presents the service hierarchy in one place: four brand pillars, the services inside each, and content marketing on its own separate map. Each pillar keeps a stable section id so the site index, the scorecard and the Start menu can deep-link into it.

## Section ids

| Pillar | Id | Legacy aliases |
|---|---|---|
| Branding | `#branding` | |
| Brand Visibility | `#brand-visibility` | `#omnichannel`, `#social`, `#aeo-geo` |
| Brand Management | `#brand-management` | |
| Brand Marketing | `#brand-marketing` | `#seo` |
| Content Marketing | `#content-marketing` | `#content` |
| Scorecard | `#scorecard` | |
| Strategy | `#strategy` | |

Legacy aliases are hidden `<span>` anchors so older links still resolve.

## Structure

1. **Intro:** breadcrumb, label, H1, lede.
2. **Service index:** a sticky deep strip that links to each pillar and the separate content map. It is one line on desktop and scrolls horizontally on small screens.
3. **Scorecard:** a semantic table in cricket scorecard form. Four `<tbody>` groups, one per pillar. Each group has a captain row (the pillar) and player rows (the services inside it). Columns are number, service, role, focus and item count.
4. **Pillar sections:** one per pillar, each with problem, work, deliverables and outcome.
5. **Content map:** a separate four-branch map outside the four brand services.
6. **Strategy:** the layer underneath every pillar.
7. **Process:** four stages.
8. **Engagement models:** three ways to work together.
9. **Tools:** plain tools chosen per engagement.

## Hierarchy

| Pillar | Services |
|---|---|
| Branding | Brand strategy, visual identity, brand voice, content strategy |
| Brand Visibility | Omnichannel marketing, AEO and GEO, digital presence, partnerships and earned |
| Brand Management | Guidelines and governance, brand operations, brand audit, brand architecture |
| Brand Marketing | SEO, campaigns, conversion, lifecycle |

**Content Marketing:** strategy and planning, production, review, distribution. It is a different discipline with its own map and can run alongside the four brand services or as a standalone engagement.

## Notes

- The scorecard is native table markup with grouped rows, not a drawer or a canvas. It stays crawlable, keyboard-operable and readable without JavaScript.
- On screens under 768 px, each scorecard row stacks: number and service on the first line, focus on the second. Role and item counts are hidden.
- Copy stays specific and avoids invented metrics or case results.
- Removing a section id breaks the site index, scorecard and menu deep links.
