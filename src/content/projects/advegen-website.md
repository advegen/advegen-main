---
title: "advegen.com"
slug: "advegen-website"
order: 3
status: "Live"
year: 2026
summary: "A static, standards-based site built to be fast, accessible and maintainable by its owners."
tags: ["Web", "Design system", "Performance"]
---

This site is a working example of the studio's web approach: static HTML generated from structured content, modern CSS, a small amount of TypeScript, and no client-side framework.

## Decisions

- Content is versioned in Git, so every change is reviewable and reversible.
- Design tokens come straight from the Brand Kit, so the site cannot drift from the identity.
- Images and fonts are optimised and self-hosted; third parties are limited to the form endpoint.
- The build fails if a banned brand value appears in the source.

## What it demonstrates

That restraint is a technical choice as much as an aesthetic one. Fewer dependencies, fewer requests and fewer surprises.
