# 04 Services

**Route:** `/services/`
**Layout:** `layouts/base.njk`
**Source:** `src/services.njk`
**Data:** `src/_data/services.json`
**Title:** Services: branding, SEO, AEO/GEO, content and omnichannel

## Intent

Shows the five service pillars and the strategy layer underneath, without turning into a page per pillar. Each pillar has a stable section id so links and the Start menu can deep-link into it.

## Section ids

| Pillar | Id |
|---|---|
| Branding | `#branding` |
| SEO | `#seo` |
| AEO and GEO | `#aeo-geo` |
| Content | `#content` |
| Omnichannel Marketing | `#omnichannel` |
| Strategy | `#strategy` |
| The tree overview | `#tree` |

`#social` is kept as a hidden alias inside the omnichannel section for older links.

## Structure

1. **Intro:** breadcrumb, label, H1, lede.
2. **Tree:** Branding as the purview with brand strategy, brand voice, SEO, AEO and GEO and content strategy as branches. Native `<details open>` keeps it crawlable and keyboard-operable.
3. **Pillar sections:** one per service, each with what it covers and how it connects.
4. **Strategy:** the layer underneath every pillar.
5. **Process:** four stages.
6. **Engagement models:** three ways to work together.
7. **Tools:** plain tools chosen per engagement.

## Notes

- The tree is progressive disclosure, not a separate page. Removing a section id breaks the menu's deep links.
- Copy stays specific and avoids invented metrics or case results.
