# Improvement audit: 2 December 2026

A full pass over the built site: code, tokens, copy, responsive behaviour, theming, accessibility, SEO/AEO, forms and operations. Every finding has an owner-facing priority and a status. Resolved items were changed and re-verified; open items are recommendations, not hidden defects.

> **Update, December 2026:** The site was simplified from 15 routes to 9 public routes. About became Meet Advegen, the person pages became Meet the team, project detail routes were folded into Work, and the Index drawer was replaced by a three-line menu. The Start menu was rebuilt as a compact Windows 98 popover. Em dashes were removed from the source and are now banned by the brand guard. Findings below that mention About, Muhammad Ali, Abdul Hadi, project detail pages, partners, target/delivered brands or the Index drawer describe the earlier state and are retained as history. The current navigation model is documented in [navigation-audit.md](navigation-audit.md) and [ui-spec-integration.md](ui-spec-integration.md).
>
> **Services update, December 2026:** The Branding-rooted services tree in N-08 and F-05 was replaced by a four-pillar scorecard (Branding, Brand Visibility, Brand Management, Brand Marketing) with content marketing on a separate map. The home index is now four equal columns and the ticker carries branding and brand marketing keywords only. Those earlier entries remain as history; see [04-services.md](../pages/04-services.md) for the current structure.

**Scope reviewed:** all 15 HTML routes plus `sitemap.xml`, `robots.txt` and `llms.txt`, both layouts, seven CSS layers, TypeScript behaviour, `site.json` / `services.json`, sitemap, robots, `llms.txt`, JSON-LD, CI and Pages workflows, backup procedure and documentation.

**Method:** static review; contrast calculation for every semantic ink/background pair; headless Chrome at 1440, 1200, 1024, 768, 390 and 320px; light, dark, system-dark and no-JS states; keyboard and reduced-motion checks; `tsc --noEmit`, `npm run check:brand`, `npm run build`, `html-validate`.

## Summary

| Priority | Found | Resolved this pass | Open |
|---|---|---|---|
| P0: launch blocker | 4 | 0 | 4 |
| P1: high value | 17 | 8 | 9 |
| P2: polish / later | 17 | 7 | 10 |
| **Total** | **38** | **15** | **23** |

“Resolved” counts every fix verified in this pass, including the correctness and accessibility items below. The four P0 items were already documented as launch prerequisites and remain open.

## 1a. Follow-up pass: navigation and interaction

A second pass answered a direct brief: the site read as static, and the ecosystem needed a menu of its own. These are additive and verified; the totals above describe the theme/mobile pass and are unchanged.

| ID | Area | Finding | Change | Priority |
|---|---|---|---|---|
| N-01 | Navigation | One drawer tried to hold both the site map and the ecosystem | Split into **Index** (site routes) and **Start** (projects, Muhammad Ali, playbook, partners, target/delivered brands, Brandvegen), each a native `<dialog>` with a footer switch to the other. | P1 |
| N-02 | Honesty | Ecosystem destinations that do not exist would become dead links | `site.startMenu` carries a status per row; Brandvegen renders as a non-interactive `In build` row. Partners and target/delivered brands deep-link to real `/work/` anchors (`#partners`, `#fit`, `#projects`). | P1 |
| N-03 | Motion | Everything below the fold appeared at once, so scrolling felt inert | CSS scroll-driven section rise (`animation-timeline: view()`), cross-document View Transitions and 1px press states: no library, no observers. | P1 |
| N-04 | Pointer | Desktop had only the native pointer | Custom ring/dot/label cursor on fine pointers, with target, press and navigation states; re-parented into open dialogs; skipped for coarse pointers and reduced motion. | P2 |
| N-05 | Mobile | Notched devices and short frames were not handled | `viewport-fit=cover` + safe-area insets on bars, start screen rows and tapes; `.topbar-cta` hides below 900px so the 768px bar no longer wraps. | P2 |
| N-06 | Install | No manifest or maskable icon | `src/manifest.njk` with path-aware `start_url`/`scope`, `#43225e` theme colour and a generated 192px icon; 512 already existed. | P2 |
| N-07 | No-JS | New triggers would have been visible but inert without scripts | `.has-js` gates the menu buttons and Start tape; the `<noscript>` nav remains the fallback. | P2 |
| N-08 | Services | Five flat cards hid the fact that Branding contains search, content and voice | `/services/` now opens with a Branding-rooted hierarchy tree, plus separate Content and Omnichannel trees; native `<details open>` keeps every leaf in the HTML. | P1 |

The orb and 3D accents are specified in [interaction-and-motion-analysis.md](interaction-and-motion-analysis.md); the hierarchy tree from that plan has shipped.

## 1. Resolved in this pass

| ID | Area | Finding | Change | Priority |
|---|---|---|---|---|
| F-01 | Theming | No dark mode; the site was light-only | Semantic surface/ink tokens, `:root[data-theme="dark"]`, system preference, persistent toggle, adaptive light/reverse brand mark, `color-scheme` and `theme-color` sync. External `theme.js` keeps the CSP free of inline scripts. | P1 |
| F-02 | Identity | Founder page, route, schema and docs still said “Ali Nisar” | Renamed to **Muhammad Ali** at `/muhammad-ali/`, including Person JSON-LD, nav, footer, drawer, `llms.txt` and all docs. Old `/ali-nisar/` now serves a `noindex` meta-refresh alias. | P1 |
| F-03 | Mobile type | 390px service titles were 15px, descriptors 10px, lede 14px; tapes cramped | 18px service titles, 12px descriptors, 16px/1.7 lede, 11px tape labels, single-column service list, 48px tapes, 40px touch targets; verified at 390 and 320. | P1 |
| F-04 | Copy | “Omni Channel Marketing” was written inconsistently and the anchor was `#social` | Canonical name **Omnichannel Marketing**, id `#omnichannel`, metadata and schema updated. A hidden `#social` anchor keeps old links working. | P1 |
| F-05 | Service index | “Omnichannel Marketing” wrapped awkwardly at 1024px; descriptors wrapped with orphans | Five-column index now starts at 1200px; the final column is 1.3fr wide so “Omnichannel Marketing” holds one line; 768–1199 uses two columns; mobile uses one column with no truncation at 390/320. | P2 |
| F-06 | Tokens | `--error`, `--error-bg`, `--success`, `--success-bg` referenced themselves, so computed values were invalid | Restored concrete light values; dark overrides remain. | P1 |
| F-07 | Accessibility | `--ink-40` was 3.61:1 on white at 9–10px (below AA) | Lightened to `#766f7b` (4.85:1); dark value is 5.17:1. Used for numbers, place labels and muted meta. | P1 |
| F-08 | SEO | Canonical, OG, sitemap, robots and JSON-LD pointed at `advegen.com` while the live site is `advegen.github.io/advegen-main` | Added `SITE_URL` data (`src/_data/siteUrl.js`); deploy workflow derives the Pages origin. Domain launch only needs the variable changed. | P1 |
| F-09 | SEO plumbing | `robots.txt` was a passthrough copy, so its Nunjucks placeholders leaked into output | Converted to `src/robots.njk` with `permalink: /robots.txt`; verified processed `Sitemap:` line. | P2 |
| F-10 | Forms | Intent and consent errors stayed visible after the user fixed them; the group error was not associated and focus could target a non-focusable paragraph | `aria-describedby` + `aria-invalid` on the fieldset and consent checkbox; errors clear on `change`; focus goes to the first invalid control or the first intent radio. | P2 |
| F-11 | Theming | Choosing light on a dark OS could still give dark native controls | `color-scheme: light` on `:root`; dark applies only when chosen or preferred. | P2 |
| F-12 | No-JS | Inner pages had no nav without JavaScript; the Index button did nothing | Added a `<noscript>` site nav below the top bar; theme falls back to system preference. | P2 |
| F-13 | Motion | Reduced-motion ticker showed a chunky native scrollbar | Thin, token-coloured scrollbar; animation still stops. | P2 |
| F-14 | Docs | Screenshots showed the old founder route and light mode only | Regenerated every screenshot, added desktop/mobile dark captures, updated README, docs index and UI map. | P2 |
| F-15 | Sitemap | Only one of three project pages was listed; paginated pages were absent from `collections.all` | Added `addAllPagesToCollections: true` to the project template; sitemap now lists all three project URLs. | P1 |

## 2. Open: P0 launch blockers

The December fix pass removed the failures these items caused in public. Each now degrades honestly instead of shipping a broken surface; the underlying provisioning work is still required to turn the feature on.

1. **Form key is not provisioned.** The build no longer publishes a dead endpoint. `src/_data/web3forms.js` reads `WEB3FORMS_ACCESS_KEY` (or `site.form.accessKey`) and contact renders the full form only when a real key exists; otherwise it shows a WhatsApp and phone panel and states that no details are collected yet. To enable the form: create the Web3Forms key, add it as the `WEB3FORMS_ACCESS_KEY` repository secret, lock it to the production domain, and test success and failure.
2. **`hello@advegen.com` is not provisioned.** Every email link is gated on `site.emailIsPlaceholder`, so the unprovisioned address is no longer printed or linked anywhere in the rendered HTML; the header, footer, Start menu, CTA and contact page fall back to WhatsApp. Create the mailbox, then set `site.email` and flip `emailIsPlaceholder` to false.
3. **Custom domain is not connected.** GitHub Pages still serves the project URL. At launch: add `CNAME`, set `PATH_PREFIX=/`, set `SITE_URL=https://advegen.com`, and enable Enforce HTTPS.
4. **Decap CMS is opt-in and cannot reach the deploy.** `/admin/` is no longer built by default: `src/admin/**` is ignored unless `CMS_ENABLED=true`. Even when enabled it needs an OAuth proxy to authenticate, and a local file edit cannot reach the `advegen/advegen-main` mirror that Pages serves. Keep it as a local authoring tool, or add the proxy and a real write path before presenting it as live editing.

## 3. Open: P1 next

1. **No permissioned proof.** Work is honest but limited to Advegen’s own projects. Two or three client case studies with written permission and a measurable outcome would do more for conversion than any visual change.
2. **No analytics.** Goatcounter is wired but disabled, so there is no data on enquiries or page performance. A privacy-friendly counter needs a CSP `connect-src` update.
3. **No dedicated service pages.** The four pillars and their 16 services live as anchors on `/services/`. Dedicated routes (starting with brand marketing and content marketing) would improve search intent matching and give each pillar its own metadata and schema.
4. **Breadcrumb schema shipped; FAQ schema is not applicable.** Visible breadcrumbs on inner pages now emit `BreadcrumbList`. There is no FAQ content to mark up; add FAQ blocks before adding `FAQPage`.
5. **Form hardening.** Honeypot only; add Web3Forms spam filtering/Turnstile if volume appears, and keep the email fallback prominent on provider failure.
6. **Security headers.** GitHub Pages cannot set HSTS, `X-Content-Type-Options` or `frame-ancestors`; the CSP is meta-only. A CDN/proxy at launch is the only real fix.
7. **No booking path.** `site.booking.enabled` is false; the contact form is the only conversion route.
8. **Editorial is mentioned but disabled.** `llms.txt` and Work reference the Brand Breakdown series, while `site.editorial.enabled` is false and `/resources/` does not exist. Publish or soften the wording before launch.
9. **No automated accessibility check.** CI validates HTML and brand values but does not run axe/Lighthouse. Add a smoke test for the home, contact and drawer states.

## 4. Open: P2 polish

1. **Per-page OG images shipped.** Each route now has its own 1200x630 card in `src/assets/img/og/`, generated by `npm run build:og`; the old shared image was removed.
2. **Raster-only logo.** The Brand Kit supplies no SVG; request one before large-format or print use.
3. **Urdu claim narrowed.** `availableLanguage` is now `["en"]` to match the English-only site. Re-add `ur` only when an Urdu surface exists.
4. **No `prefers-contrast` / `forced-colors` tuning.** The token system makes this cheap to add when needed.
5. **No responsive image set.** Only brand marks and the OG image are raster; `srcset` is unnecessary at current sizes but should be revisited if photography is added.
6. **Sitemap `lastmod` now reflects each build.** Every URL carries the build date, which is accurate for a static site regenerated as a whole; switch to explicit `updated` front matter if per-page edit dates become meaningful.
7. **Meta-refresh is not a 301.** GitHub Pages has no server redirects; `/ali-nisar/` uses `noindex` + canonical + refresh, which is the best static fallback.
8. **Desktop stage scrolls internally at short heights.** At 1024×900 the cover scrolls inside the frame rather than the page. Deliberate, but worth revisiting if analytics shows short laptop heights.
9. **Backups are manual.** Snapshots are correct but depend on running the documented commands; schedule them if the site becomes business-critical.
10. **Mobile drawer footer wraps.** Email and phone fall to a second line at 390px; acceptable, but a two-row layout would be cleaner.

## 5. Verified states

- **Build:** TypeScript strict passes, brand guard passes, Eleventy builds 15 HTML pages plus sitemap, robots and llms, `html-validate` passes.
- **Light:** 1440, 1200, 1024, 768, 390, 320. No horizontal overflow (`scrollWidth === clientWidth`).
- **Dark:** system dark on home, services, about, contact and drawer; explicit toggle persists across reload; `aria-pressed`, label and `theme-color` update.
- **No JS:** system dark applies, toggle hidden, reverse logo shown, `<noscript>` nav available.
- **Reduced motion:** intro and ticker stop, content remains readable and scrollable.
- **Rename:** `/muhammad-ali/` renders the new identity and schema; `/ali-nisar/` redirects with `noindex`.
- **Copy:** “Omnichannel Marketing” appears in nav data, service index, service section, metadata, schema and `llms.txt`.
- **Sitemap:** all five main routes, all three project pages, both people pages and legal pages; alias, admin, thanks and 404 excluded.

## 6. Re-running the checks

```bash
npx tsc --noEmit
npm run check:brand
npm run build
npx html-validate "_site/**/*.html"
```

For a preview build with correct absolute URLs:

```bash
SITE_URL=https://advegen.github.io/advegen-main PATH_PREFIX=/advegen-main/ npm run build
```

The screenshot procedure and viewport list are documented in [../screenshots/README.md](../screenshots/README.md).
