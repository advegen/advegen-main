# 03 Meet the team

**Route:** `/team/`
**Layout:** `layouts/base.njk`
**Source:** `src/team.njk`
**Title:** Meet the team: the people behind Advegen

## Intent

One page for the people, replacing the separate founder and contributor routes. It states the studio model honestly: founder-led, small by design, specialists brought in when a project needs them.

## Team

Rendered from `site.team` in `src/_data/site.json`.

| Person | Role | Status |
|---|---|---|
| Muhammad Ali | Founder | Founder-led |
| Tooba Sheikh | SEO team lead | Team lead |
| Abdul Hadi | Content strategist, contract | Contract |

- Muhammad Ali is the founder. There is no other founder, and no Ali Nisar.
- Tooba Sheikh leads the SEO team.
- Abdul Hadi is a co-founder of Emplowise and a content strategist at Advegen on a contract basis. He leads the teams across management and handles communication and documentation. His LinkedIn is linked from the card.

## Structure

1. **Intro:** breadcrumb, label, H1, lede.
2. **Team grid:** monogram, name, role, status, summary and focus list per person.
3. **Founder and contract distinction:** a short explanatory block.
4. **CTA.**

## Data and schema

- The grid loops `site.team`; edit the data file, not the template, to change people.
- JSON-LD is an `AboutPage` with an Organization `mainEntity`, a `founder` and an `employee` list.
