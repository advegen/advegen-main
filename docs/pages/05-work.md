# 05 Work

**Route:** `/work/`
**Layout:** `layouts/base.njk`
**Source:** `src/work.njk`
**Data:** `src/_data/work.json`
**Title:** Work: current projects and previous work

## Intent

A small, honest work page. No partner wall, no generic case-study archive, no invented logos or metrics. It shows what Advegen is building now, the project before this, and an open invitation for the next one.

## Ongoing projects

Rendered from `work.ongoing`:

| Id | Project | Status | Link |
|---|---|---|---|
| `emplowise` | Emplowise | In progress | None. Described as a product project in progress. |
| `brandvegen` | Brandvegen | Cohort in preparation | `/brandvegen/` |
| `next` | The next project can be you | Open | `/contact/` |

## Previous project

`#previous` renders `work.previous`:

- **AWS Community Day Karachi 2026**, Completed. A community event that brought the city's cloud community together for a day of talks and workshops.

## Section ids

- `#projects`: ongoing work.
- `#previous`: the project before this.
- Each card also carries its project id (`#emplowise`, `#brandvegen`, `#next`, `#aws-community-day-karachi-2026`).

## Notes

- Emplowise has no public URL yet. It is a non-link card, not a dead link.
- The Start menu links to `#emplowise` and `#previous`, so those ids must stay.
- The final CTA repeats "The next project can be you" and links to contact.
