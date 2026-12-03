# 03 Meet the team

**Route:** `/team/`
**Layout:** `layouts/base.njk`
**Source:** `src/team.njk`
**Title:** Meet the team: the lineup

## Intent

One page for the people, replacing the separate founder and contributor routes. It frames the studio as a small cricket side: a lineup with a founder, a team manager and a contract content strategist, plus an honorable mention for two co-founders.

## Team

Rendered from `site.team` in `src/_data/site.json`. The `group` field decides whether a person appears in the lineup or the honorable mention list.

| Person | Role | Status | Group |
|---|---|---|---|
| Muhammad Ali | Founder | Founder-led | Lineup |
| Tooba Sheikh | Team Manager | Team lead | Lineup |
| Abdul Hadi | Content Strategist (Contract) | Contract | Lineup |
| Arsal Haider Jaffri | Co-Founder | Honorable mention | Mention |
| Saad | Co-Founder | Honorable mention | Mention |

- Muhammad Ali is the founder. There is no Ali Nisar.
- Tooba Sheikh manages the team and leads SEO. Her LinkedIn is linked from the card.
- Abdul Hadi is a co-founder of Emplowise and a content strategist at Advegen on a contract basis. He leads the teams across management and handles communication and documentation. His LinkedIn is linked from the card.
- Arsal Haider Jaffri and Saad are co-founders named in the honorable mention list, outside the main lineup.
- The lineup label and the honorable mention block carry the cricket-side framing. No other cricket language is used on the page.

## Structure

1. **Intro:** breadcrumb, "The lineup" label, H1 and lede.
2. **Lineup grid:** monogram, name, role, status, summary and focus list for the three lineup members.
3. **Honorable mention:** a hairline list of the two co-founders, name and role only.
4. **How the team works:** founder-led strategy, specialists per project and public proof only.
5. **Studio link and CTA.**

## Data and schema

- The grid loops `site.team` and filters on `group`: `lineup` renders cards, `mention` renders the honorable mention list.
- JSON-LD is an `AboutPage` with an Organization `mainEntity`, a `founder` and an `employee` list that includes all five people.
- Tooba Sheikh and Abdul Hadi carry `sameAs` links to LinkedIn.
