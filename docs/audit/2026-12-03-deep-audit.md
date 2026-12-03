# Deep audit and fix plan, 3 December 2026

Build audited: `2fa55d6` at `http://127.0.0.1:8080`, Chrome 152, axe-core 4.10.2 with
`prefers-reduced-motion: reduce`, DOM probes at 1440x900, 390x667 and 320x568.
Backup before changes: `/data/backups/advegen-2026-12-03-pre-fixes/`.

## Status: implemented

The fixes shipped in commit `4dd334a` and are live on the Pages mirror. Verification after the pass:

- `npm run check`, `html-validate` and `npx tsc --noEmit` pass.
- axe-core reports zero violations on all 9 public routes at 1440x900.
- No horizontal overflow at 1440, 1200, 1024, 900, 768, 600, 390 or 320.
- Home and inner pages share a 1426 px client width at 1440; the 15 px jump is gone.
- Start footer is visible at 390x667, 375x600 and 320x568.
- Contact renders the form only with `WEB3FORMS_ACCESS_KEY`; otherwise it shows WhatsApp and phone and collects nothing.
- No rendered page contains `hello@advegen.com`; `/admin/` returns 404.
- Each route has its own OG card, canonical and `BreadcrumbList`; Brandvegen carries `Course` schema.
- Sitemap `lastmod` is the build date; all 9 routes, robots and llms return 200 live.

**Follow-up (same day):** the three-line dropdown became a full-screen index of five key pages, Start moved to a bottom-anchored panel with an internal scrollbar, and the home route now uses one document scroll instead of a nested stage scroll. The bootup and crisp-motion plan is in [../design/bootup-and-motion-plan.md](../design/bootup-and-motion-plan.md).

**Services follow-up:** the five flat service names were regrouped into four pillars (branding, brand visibility, brand management, brand marketing) with content marketing on a separate map. `/services/` now leads with a semantic scorecard table, the home index is four equal cards, and the ticker carries branding and brand marketing keywords only. See [../pages/04-services.md](../pages/04-services.md).

## What this pass found beyond the first audit

### Blocking defects

1. **The Start menu footer is clipped, not merely below the fold.** At 390x667 the
   footer sits at y=715 to 747 while the dialog ends at 659; at 320x568 it sits at
   y=834 while the dialog ends at 560. `.start-menu { overflow: hidden }` makes the
   email and label unreachable at every phone height tested. The footer must move out
   of the scrolling main area into a fixed grid row.
2. **The form is dead in production.** The live build renders
   `value="REPLACE_WITH_WEB3FORMS_ACCESS_KEY"`. Every submission fails, while the
   page looks ready to accept enquiries.
3. **The fallback address is not provisioned.** `site.emailIsPlaceholder` is `true`,
   but no template reads it. The placeholder email is printed in the header, footer,
   contact page, form error, thank-you page, legal pages and schema.
4. **The CMS cannot publish.** Decap commits to `advegen/Advegen-Website-Main`,
   while Pages deploys from the SHA-1 mirror `advegen/advegen-main`. There is no
   mirror automation, so an edit in `/admin/` never reaches the site.

### Accessibility

5. **Contrast:** `.num` labels are `--ink-40` (`#766f7b`) on mist (`#f3f0f6`) at
   **4.30:1**, below the 4.5:1 minimum. Confirmed by axe on Meet Advegen (4 nodes),
   Services (3) and Brandvegen (4).
6. **Nested interactive controls:** five `<summary><a>` pairs on Services. axe
   reports `nested-interactive` at serious impact.
7. **Landmarks:** the home motto and ticker sit outside any landmark. axe reports
   `region` for `.tidbit-set` and `.ticker-group`.
8. **Complementary landmark:** Contact nests `<aside>` inside `<main>`. axe reports
   `landmark-complementary-is-top-level`.
9. **Tap targets:** 16 to 24 visible controls per page are under 24x24 CSS pixels.
   The worst are `.site-menu-contact` at 98x18, menu rows at 18 to 21px high, the
   Start close control at 16x18, and footer links at 17 to 21px high.

### Search and metadata

10. **Descriptions over 160 characters:** home 171, services 168, contact 171.
11. **Titles are inconsistent:** Services uses `| Advegen`, others put the brand in
    the sentence, and Privacy and Terms drop the brand entirely (14 and 12 chars).
12. **One Open Graph image for all nine routes**, with no `og:image:alt`.
13. **Visible breadcrumbs have no `BreadcrumbList`.** Brandvegen has a three-level
    breadcrumb.
14. **No `Course` schema for Brandvegen**, despite being the only course-shaped offer.
15. **`availableLanguage` claims Urdu**, but no page contains Urdu.
16. **Home has one heading and 87 words** inside `<main>`. The five service names are
    spans, so the page with the most authority has no service-level outline.
17. **Sitemap `lastmod` is identical on every URL** because it uses file dates.

### Interface and motion

18. **No menu motion:** the three-line panel and Start dialog appear and disappear
    with no transition. The only page motion is behind
    `@supports (animation-timeline: view())` with no fallback.
19. **Custom cursor:** global `cursor: none`, a 0.22 lerp (about 0.4s to settle),
    redundant `Open` and `Select` labels, no opt-out, and it still hides the OS
    cursor for reduced-motion users.
20. **Scrollbar:** home has `clientWidth` 1440, services 1425, a 15px jump. The
    scrollbar is unstyled and `scrollbar-gutter` is `auto`.
21. **Services is 9,399px tall at 1440 and 14,608px at 390**, with no in-page
    navigation.
22. **Logos:** every page loads a 128px and a 512px bitmap for the theme toggle, plus
    a 160px footer mark. The 512px image is displayed far below its intrinsic size.

### Operations

23. **No analytics.** GoatCounter is disabled with an empty `src`.
24. **No security headers.** GitHub Pages serves HSTS and
    `access-control-allow-origin: *`, but no CSP header, `X-Content-Type-Options`,
    `X-Frame-Options` or `Permissions-Policy`. The CSP meta tag cannot enforce
    `frame-ancestors`.
25. **`/admin/` is published without an OAuth proxy**, giving a broken login screen
    to anyone who finds it.

## Fix plan for this pass

### P0, make the site honest

- Move the Start menu footer into a fixed grid row so it is always visible.
- Read the Web3Forms key from `WEB3FORMS_ACCESS_KEY` or `site.form.accessKey`.
  If no key is configured, do not render a form that cannot submit. Render the
  direct channels instead, with a clear note that the form is being connected.
- Make every template respect `site.emailIsPlaceholder`. When true, do not print or
  link the placeholder address; lead with WhatsApp and phone instead.
- Publish `/admin/` only when `CMS_ENABLED=true`, and document that the CMS writes
  to the source repository while Pages deploys from the mirror.

### P1, the three complaints

- Delete the custom cursor JavaScript and CSS, and the `data-cursor-label`
  attributes. Restore the native cursor everywhere.
- Add `scrollbar-gutter: stable` and a brand-consistent scrollbar. Re-measure the
  home and services `clientWidth` at 1440.
- Add a 140ms open transition to the three-line panel and a discrete open/close
  transition to the Start dialog. Add an `IntersectionObserver` fallback for the
  scroll reveal. Keep the reduced-motion kill switch.

### P2, accessibility and structure

- Darken `--ink-40` to `#6f6875` (4.75:1 on mist, 5.37:1 on white).
- Replace the five Services `<details><summary><a>` blocks with static headings and
  lists; they are all `open` by default, so nothing is lost.
- Add a sticky in-page service index, with anchor links, to shorten the 9,399px
  scroll.
- Change Contact's `<aside>` to a `<div>`.
- Mark the decorative motto and ticker `aria-hidden`, keeping the pause control
  outside the hidden node.
- Raise menu, close and footer tap targets to at least 24px, preferably 40px.

### P3, search and sharing

- Normalise titles to one `Page: descriptor | Advegen` pattern, all under 60 chars.
- Cut home, services and contact descriptions below 160 chars; thicken privacy and
  terms descriptions.
- Generate one 1200x630 Open Graph card per public route and add `og:image:alt`.
- Add `BreadcrumbList` from explicit front matter, including Brandvegen's three
  levels.
- Add `Course` JSON-LD to Brandvegen.
- Remove `ur` from `availableLanguage`.
- Give home a real service outline: a visually hidden H2 and H3 service names.
- Use the build date for `lastmod`, not a uniform file date.

## Verification

- `npm run check` (brand guard, build, html-validate).
- `npx tsc --noEmit`.
- Re-run the CDP audit: zero axe violations, no horizontal overflow at 320, 390 and
  1440, Start footer visible at 320x568 and 390x667, 1440 `clientWidth` equal on home
  and services.
- Keyboard: Escape, Tab wrap, focus return, three-line menu without JavaScript.
- Lighthouse mobile and desktop on home, services and contact.
- Verify the form branch with and without a key.

## Sync after verification

1. Commit to `main` and push `Advegen-Website-Main`.
2. Convert to SHA-1 with `git fast-export` / `git fast-import`, push to
   `advegen-main`, then merge the same history into `advegen-main-backup` and
   `advegen-main-shadow`.
3. Split `docs/` and push to `advegen-documentation`, then its backup and shadow.
4. Verify the Pages workflow and the live routes.
