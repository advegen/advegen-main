# Interaction & motion analysis: 2 December 2026

A deep pass on why the site reads as static, how the requested two navigation layers fit together, and what it takes to make the surface feel premium without turning a fast editorial site into an animation demo.

This document is an analysis and a build plan. It is not a claim that everything described is already shipped. Phase 1 is implemented and verified; later phases have acceptance criteria and dependencies.

> **December 2026 update:** The two dialogs described here were replaced. The Index drawer was removed in favour of a three-line `<details>` menu, and Start was rebuilt as a compact Windows 98 popover. References to "Index" below describe the earlier model. The current navigation is documented in [navigation-audit.md](navigation-audit.md) and [ui-spec-integration.md](ui-spec-integration.md). The services orb and the 3D services diagram remain unshipped roadmap items; the only shipped tilt is the home cover icon (ADR-0011).
>
> **4 December 2026, scroll and motion pass.** The home is no longer a single non-scrolling cover. It keeps the cover as the exact first viewport and continues into a four-service studio index, the shared CTA band and the footer, with a sticky rail beside them (ADR-0012). The pass also closed three motion gaps: Start now animates out before `dialog.close()`, the cover enters after the boot, and the menus, index rows and scroll cue carry staged entrances. The section 5 recipes below are updated to the shipped values.
>
> **Superseded: the custom pointer.** The ring/dot/label cursor described in §6 was removed after a direct complaint that it was annoying. The site now uses the native pointer on every device, including fine pointers. Short open/close motion was added to both menus instead (140 ms fade plus 6 px rise on Start, 160 ms fade plus 8 px rise on the full-screen index), and the scrollbar is styled and gutter-stable. A bootup and crisp-motion plan is recorded in [bootup-and-motion-plan.md](bootup-and-motion-plan.md); it shipped on 3 December 2026 and was refined on 4 December 2026. Everything else in the motion system (view transitions, the single observer reveal, press states, reduced-motion branch) still holds. Later sections that describe the custom pointer are retained as history, not as the shipped state.

---

## 1. Verdict

The site is not static because it lacks decoration. It is static because it has almost no **state**, no **continuity** and no **pointer expression**:

- Every navigation is a full document load with an instant cut.
- Hover changes colour; almost nothing responds to where the pointer actually is.
- The only authored motion was a one-off intro and a looping ticker.
- Every page uses the same vertical rhythm, so moving between routes feels like replacing text inside one template.
- The service model is a flat list of five anchors. There is no hierarchy to explore and no spatial model to remember.
- The Index drawer is the only progressive disclosure, and it is a list of links, not a place.

The fix is a system, not a pile of effects: two navigation layers with different jobs, a small motion vocabulary, a pointer that communicates state, and later a spatial model for services (the orb). The constraints stay: no gradients, no shadows, no glass, no stock imagery, no motion that blocks reading.

---

## 2. Current-state evidence (before this pass)

| Area | Measured before this pass | Consequence |
|---|---|---|
| Delivery | 15 static HTML routes, server-rendered, no hydration | Excellent speed and SEO; no client state between pages |
| Initial JS | ~6.6 KB minified (~2.5 KB gzip) | Form, dialogs, theme, intro; almost nothing interactive per page |
| CSS | ~53.6 KB minified / ~10 KB gzip | One stylesheet, six cascade layers |
| Authored motion | Intro 1.4 s once per session; ticker 42 s loop; hover 140–240 ms | Motion exists as an entrance and a loop, not as feedback |
| Page transition | Hard cut, no shared-element continuity | Every click reads as “new document”, not “same place” |
| Scroll | No reveal, no progress, no parallax, no sticky narrative | Long pages feel like a document dump |
| Pointer | `:hover` colour changes only | No cursor state, no magnetic pull, no press depth |
| Navigation | One Index drawer with five site links | No distinction between “where am I in the site” and “what else exists” |
| Services | Five flat anchors on `/services/` | Branding does not visibly contain search, content or channels |
| Touch | Responsive layout, 40–48 px targets | Behaves correctly, but no app-like port (no manifest, no safe-area compensation) |

Screenshots at 1440, 1200, 1024, 768, 390 and 320 confirm the layout is stable. The problem is perceptual, not structural.

**Phase 1 addresses five rows below the fold of this table:** page transitions, scroll reveals, the pointer, two-tier navigation and installability. Phase 2 replaced the flat services list with a Branding-rooted tree; the December services pass then replaced that tree with the four-pillar scorecard and a separate content map. The payload figures are unchanged; the orb and 3D are Phase 3–4.

---

## 3. Root causes of the static feeling

1. **No continuity.** The browser replaces the whole document. The top bar and footer are re-rendered identically, so the eye gets no anchor that survives the click.
2. **No pointer expression.** On a premium site the pointer is part of the identity. Here it is the operating-system arrow with a colour swap on links.
3. **One rhythm.** `page-intro → section → section → CTA` repeats everywhere. Without a change in pace, scroll position stops meaning anything.
4. **No hierarchy to explore.** Branding, SEO, AEO/GEO, Content and Omnichannel sit side by side, although the studio’s own description makes Branding the purview and the rest the work inside it.
5. **No app surface.** The site is a set of documents. There is no launcher, no persistent “places”, no sense of an ecosystem around the studio.

---

## 4. Two navigation layers

The two layers answer different questions. They must not become two copies of the same menu.

| Layer | Question it answers | Trigger | Contents | Surface |
|---|---|---|---|---|
| **Index** | “Where am I in this site?” | `INDEX` in the top tape / top bar, brand mark in the home rail | Home, About, Services, Work, Contact | Deep-purple stepped drawer, numbered 01–05 |
| **Start** | “What else exists around Advegen?” | `START` in the top tape / top bar, brand mark on the home rail, `Start / ecosystem` in the Index foot | Projects, Muhammad Ali, Advegen playbook, Partners, Brands we want to work with, Brands enhanced by Advegen, Brandvegen | Full-screen launcher, seven numbered places, status per place |

Both are native `<dialog>` elements. Only one is open at a time; each footer has a switch to the other. Escape, backdrop click and scroll lock are native. The controller adds the Tab wrap, opener-aware focus return and back/forward-cache cleanup, because a native modal makes the page inert but does not cycle Tab inside the dialog.

**Link first, dialog second.** Index is an `<a href="/index/">` that the script upgrades to a dialog by intercepting the click only when `showModal` exists. If JavaScript fails, is blocked, or the browser lacks modal support, the same control navigates to `/index/`: a plain page listing every route. Start has no page of its own yet, so without modal support its button falls back to `/index/#ecosystem`. Modified clicks (⌘/Ctrl/Shift/Alt or middle) are never intercepted, so opening a new tab still works. The home cover also carries a visible About / Work / Contact / All pages row, so the first page is never a dead end.

### 4.1 Start menu entries as shipped

| # | Place | Destination | Status | Note |
|---|---|---|---|---|
| 01 | Projects | `/work/` | Live | The public work index |
| 02 | Muhammad Ali | `/muhammad-ali/` | Live | Founder page and portfolio |
| 03 | Advegen playbook | `/work/advegen-method/` | Live | The method page |
| 04 | Partners | `/work/#partners` | Live | Partner categories, not a logo wall |
| 05 | Brands we want to work with | `/work/#fit` | Live | The fit profile; deliberately not a target list |
| 06 | Brands enhanced by Advegen | `/work/#projects` | Live | Advegen’s own brands |
| 07 | Brandvegen |: | **In build** | Public repo exists but is empty; no route or live site yet |

Entry 07 is rendered as a non-link with an `In build` status. This is deliberate: a launcher that lies about a destination is worse than one that admits the work is not ready.

### 4.2 Decisions still needed

- **Brandvegen** needs either a route on this site, a separate live site, or a decision to remove it from Start until it exists.
- **Brands we want to work with** currently resolves to the fit profile. If it should become a named target list, it needs its own page, content model and editorial policy.
- **Brands enhanced by Advegen** currently resolves to Advegen’s own projects. If it should include client brands, it needs permissioned case studies first.
- **Advegen playbook** currently points at the method page. If the playbook is a larger body of work (principles, templates, standards), it needs its own route and index.

---

## 5. Motion system

### 5.1 Vocabulary

| Token | Value | Use |
|---|---|---|
| `--dur-1` | 120 ms | Press, tap, caret |
| `--dur-2` | 220 ms | Hover, cursor state, small UI |
| `--dur-3` | 420 ms | Panels, menu rows, page enter |
| `--dur-4` | 720 ms | Deliberate reveals only |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entering, settling |
| `--ease` | `cubic-bezier(0.2, 0.6, 0.2, 1)` | Existing default |

Rules: animate `opacity`, `transform`/`translate`, `clip-path` and colour. Never animate layout dimensions in a loop. Never hide content that search engines or no-JS users need. Entrances stay at or under 520 ms; the only loops are the unshipped orb orbit and the 2400 ms scroll cue, which is a single travelling segment, not page motion.

### 5.2 Page transitions

Cross-document View Transitions (`@view-transition { navigation: auto; }`) fade the old root and rise the new one by 8 px over 220–420 ms. Chromium supports it today; recent Safari does; Firefox falls back to an instant navigation. The site remains a multi-page document, so history, caching and printing still work.

### 5.3 Scroll

Sections use one IntersectionObserver reveal in every browser: content already on screen is settled at load, and content below rises 16 px as it enters. There is no scroll-driven animation, so nothing translates while it is being read. Without JavaScript the layout is static. The four home index rows use the same observer and settle with 45 ms steps once the section enters.

A 2 px `--accent-ink` hairline is fixed to the top of the viewport on scrollable pages. It is painted from a passive scroll listener through `requestAnimationFrame` and only updates `transform: scaleX()`, so it never causes layout. It is hidden when the document has no scroll range and absent without JavaScript. The home now scrolls, so the hairline appears there too.

The cover adds one authored loop: a lilac `SCROLL` cue whose 1 px line carries a short bright segment down over 2400 ms. It links to `#studio`, disappears on short desktop viewports, sits in flow under the cover action on phones so enlarged text cannot push it onto the button, and is static under reduced motion. It stops mattering once the visitor scrolls.

### 5.4 Feedback

- Buttons translate down 1 px on press and, on fine pointers, drift up to 6 x 4 px toward the pointer.
- Arrows move on hover.
- Start opens in 140 ms, staggers rows 6 px apart at 18 ms intervals, and closes with a 160 ms fade and 6 px drop before the native dialog closes at 180 ms.
- The three-line panel drops 4 px; its rows rise 8 px at 20 ms intervals over 240 ms.
- After the boot, the cover icon, headline, action and scroll cue rise 14 px and fade in over 480 to 520 ms with 60 ms steps.
- The home index rows rise 0.75rem and settle with 45 ms steps as the section enters.
- The Start title bar shows the Karachi time and doubles as the window handle: drag, arrow keys or double-click.
- The home cover icon tilts up to 2.6° toward a fine pointer; the scroll cue is the only loop.
- Reduced motion collapses every duration to `0.01ms` and disables view transitions, the magnetic drift, the tilt, the menu stagger, the cover entrance and the scroll cue. The scroll hairline still reports position, with no transition.

---

## 6. Pointer system (superseded)

The ring/dot/label pointer described in this section shipped in Phase 1 and was later **removed**. It was reported as annoying, and the native pointer reads better on a document site. The section is kept as a record of what was tried and why the removal was the right call.

The current pointer is the operating system default everywhere. Link targets keep their hover colour and 1 px press state. Nothing hides or re-parents the cursor.

| State | Trigger | Visual | Why |
|---|---|---|---|
| Default | Pointer over the page | 30 px hairline ring + 4 px dot | Reads as a precise tool, not a blob |
| Target | `a`, `button`, `summary`, `label`, `[data-cursor]` | 46 px ring, 8% tint, label `Open` / `Select` / `Start` / `Index` | Confirms the element is actionable before the click |
| Press | `pointerdown` | 20 px filled ring, dot hidden | Physical feedback |
| Navigate | Click on `a[href]` | 88 px ring fades over 320 ms | Converts the pointer into the transition |
| Field | `input`, `textarea`, `select` | Custom pointer hides, native text cursor returns | Typing must feel native |
| Menu | Dialog open | Cursor is moved inside the `<dialog>` | Native top layer would otherwise cover it |

The cursor is built only when a mouse or pen is present, is `aria-hidden`, and never appears on touch. The ring uses brand ink with a white outer hairline so it stays visible on white, on the dark surface and on the deep-purple panels. `prefers-reduced-motion` removes the trailing interpolation, not the cursor.

This is Phase 1. The magnetic buttons, cover tilt and Start-window drag discussed here shipped later, limited to primary buttons, the cover icon and the title bar on fine pointers; see [ADR-0011](../adr/0011-movable-start-window.md).

---

## 7. Services hierarchy (shipped) and the orb (next)

### 7.1 The model

Branding is the purview, not a sibling. The tree the site should express:

```
Branding (purview)
├── Brand strategy
├── Positioning & messaging
├── Brand voice
├── Visual identity
├── Search
│   ├── SEO
│   ├── AEO
│   └── GEO
├── Content
│   ├── Content strategy
│   ├── Editorial & long-form
│   ├── Social & short-form
│   └── Review & learning loop
└── Omnichannel marketing
    ├── Channel roles
    ├── Message adaptation
    └── Calendar & reporting
```

This does not discard the five public pillars. It explains them: SEO, AEO, GEO, Content and Omnichannel are the work inside the Branding purview, and Content has its own subtree.

Shipped data shape. It is additive: the flat `pillars` array stays because the pillar sections, anchors and `Service` schema still use it, and the tree is a second view over the same offer.

```json
"tree": {
  "title": "Branding is the purview. Everything else grows from it.",
  "body": "…",
  "root": {
    "title": "Branding",
    "summary": "…",
    "branches": [
      { "title": "Brand strategy", "summary": "…", "href": "#branding", "leaves": ["…"] },
      { "title": "SEO", "summary": "…", "href": "#seo", "leaves": ["…"] }
    ]
  },
  "trees": [
    { "title": "Content", "summary": "…", "href": "#branding",
      "branches": [{ "title": "Strategy and planning", "leaves": ["…"] }] }
  ]
}
```

Every node is plain HTML: `<details open>` disclosures with a nested list of leaves, rendered by `services.njk` and styled with 1px gaps rather than shadows. The root panel stays deep purple with white text in both themes. The orb, when it ships, is an additional view: never the only place the words exist.

### 7.2 The orb

- **Centre:** the Advegen monogram, reverse on the deep ground.
- **Outer ring:** Branding, labelled at four points: strategy, positioning, voice, identity.
- **Inner orbit:** SEO, AEO, GEO, Content, Omnichannel at 72° intervals.
- **Content sub-orbit:** opens on hover, focus or tap; four children on a smaller radius.
- **Motion:** one slow orbit (90–120 s), labels counter-rotated to stay upright, paused on hover/focus and under reduced motion.
- **Interaction:** hover/focus highlights the path to the centre and swaps a side panel; click goes to the matching service anchor; keyboard users tab through the nodes.
- **Mobile:** do not shrink the orb. Swap it for a vertical nested tree with the orb only as a decorative header.

### 7.3 Rendering options

| Option | Weight | Pros | Cons | Verdict |
|---|---|---|---|---|
| SVG + CSS transforms | ~0 KB JS | Crisp, accessible, brand-exact, static fallback | No true depth or shader effects | **Recommended first** |
| Canvas 2D | ~8–15 KB | Cheap orbits, particles | Text becomes manual; accessibility fallback needed | Possible for accents |
| WebGL / OGL | ~25–120 KB | True depth, pointer-reactive field | Budget, battery, fallback, CSP care | Optional phase, one canvas only |

The orb should be **SVG + CSS 3D** first. A shader is only justified if the static orb tests as “nice but flat”, and then only on the home route, lazy-loaded after idle, with a hard 120 KB gzip budget and a static fallback.

### 7.4 Accessibility and SEO guardrails

- All node labels exist as HTML text, in headings or a visually hidden nested list.
- The orb container is not a focus trap; nodes are ordinary links/buttons.
- Decorative rings and moving parts are `aria-hidden`.
- `prefers-reduced-motion` freezes the orbit and removes the tilt.
- No content is revealed only on hover; focus and tap do the same thing.
- The flat `/services/#seo` anchors keep working, so existing links and search results do not break.

---

## 8. Native ports

| Capability | Desktop (fine pointer) | Mobile (coarse pointer) | Fallback |
|---|---|---|---|
| Navigation | Index + Start dialogs, hover preview | Same dialogs, full-screen, 44 px+ rows | `<noscript>` site nav, hidden text buttons |
| Pointer | Custom ring, labels, press, navigation | None | Native touch |
| Motion | View transitions, scroll rise, tilt | Same but shorter distances; no tilt | Reduced motion freezes |
| Page frame | Cover is the first viewport; the page scrolls to the index | Cover subtracts the bar and safe area; the page scrolls | Auto height; index always present |
| Install |: | Web app manifest, standalone display, 192/512 icons | Browser tab |
| Haptics |: | Optional `navigator.vibrate(8)` on menu open | Silent |

The manifest is present and path-aware (`start_url` follows `PATH_PREFIX`). It makes the site installable/standalone where the browser supports it. There is no service worker, so there is no offline mode; adding one is a separate decision because it introduces cache invalidation and a new failure surface.

---

## 9. Performance and accessibility budgets

| Budget | Limit | Current |
|---|---|---|
| Initial JS (gzip) | ≤ 12 KB | ~4.6 KB |
| CSS (gzip) | ≤ 20 KB | ~12.2 KB |
| CSS (minified) | ≤ 66 KB | ~64.1 KB |
| LCP (4G, mid mobile) | < 2.0 s | Fonts preloaded, no hero image dependency |
| CLS | < 0.02 | No dimension-less media; safe-area padding uses fixed rows |
| Long tasks | None on load | No framework, no hydration, no cursor loop |
| 3D addition | ≤ 120 KB gzip, lazy | Not shipped |
| Contrast | AA for all text | Dark tokens already 5:1+; menu uses white on deep |

Non-negotiables: no scroll hijacking, no autoplay video, no custom cursor on touch, no essential text inside canvas/WebGL, no motion without a reduced-motion branch.

---

## 10. Roadmap

| Phase | Scope | Status |
|---|---|---|
| **0. Analysis** | This document; measured audit; IA and orb spec | **Done** |
| **1. Navigation + interaction foundation** | Start menu, Index/Start split, view transitions, scroll rise, press states, custom pointer, manifest, safe areas | **Done** (this pass) |
| **2. Services tree** | `services.tree` data, accessible nested tree on `/services/`, anchors and `Service` schema | **Done** (this pass) |
| **3. Orb** | SVG/CSS 3D orb on the home or services page, side panel, keyboard, mobile tree | Next |
| **4. 3D accents** | Pointer tilt on the orb/cover mark; optional single WebGL field with a lazy import and budget gate | Optional |
| **5. Native refinements** | Haptics, install prompt, gesture audit, offline decision, interaction analytics | After Phase 3 |
| **6. Content for Start** | Partners, target brands, enhanced brands, Brandvegen, playbook expansion | Blocked on decisions in §4.2 |

### Acceptance criteria for Phase 2

- A user can see that Branding contains search, content and channels without hovering.
- Every node is reachable by keyboard and available as text with JavaScript disabled.
- Existing `/services/#seo`, `#aeo-geo`, `#content`, `#omnichannel` links still resolve.
- The page still passes `html-validate`, the brand guard and the TypeScript check.
- No new runtime dependency is added for the tree view.

### Acceptance criteria for Phase 3

- 60 fps on a 2019-class Android device with the orbit running (or the orbit pauses off-screen).
- The orb is fully understandable as a nested list with CSS and JS disabled.
- Reduced motion produces a still, legible diagram.
- The orb does not become the LCP element; the H1 stays first.
- A static screenshot is indistinguishable in structure from the live version.

---

## 11. What was deliberately not done

- No animation library. The whole interaction layer is ~6.6 KB minified.
- No scroll hijacking or pinned sections.
- No loading overlay or page-transition curtain.
- No custom cursor anywhere; the native pointer is used on touch and fine pointers alike.
- No WebGL before the hierarchy is readable.
- No new content pages for Start destinations that have no verified content.
- No gradients, shadows, glass or glow, per the Brand Kit and brand guard.

---

## 12. Verification log (Phase 1)

- `npx tsc --noEmit`: pass.
- `npm run check:brand`: pass, no banned values.
- `npm run build`: 15 HTML routes, manifest and assets written.
- `npx html-validate "_site/**/*.html"`: pass.
- Start menu: open, close, switch to Index and back, Escape, focus trap, scroll lock, footer visible at 320x568, 360x640 and 390x667: verified in headless Chrome.
- Start window: drag from the title bar follows the pointer inside an 8 px margin, position survives close/reopen and same-tab navigation, arrow keys nudge 16 px, double-click snaps to the bottom-right, and the mobile layout ignores the stored position: verified in headed Chrome at 1440x900.
- Flourishes: `KHI HH:MM` clock ticks, the progress hairline scales with scroll and hid on the then non-scrolling home (the home scrolls since ADR-0012), magnetic buttons offset toward the pointer and the cover icon tilts: verified in headed Chrome, with the effects absent in headless and under reduced motion.
- Pointer: native cursor restored at 1440; the removed ring/dot/label is absent from the DOM.
- Widths: 1440, 1200, 1024, 768, 390 and 320; no horizontal overflow; top bar CTA hides below 900 px.
- No JS: Start/Index buttons hidden; the three-line menu and the `<noscript>` site nav remain.
- Reduced motion: menu stagger, view transition and scroll rise disabled.
- Dark theme: menu, top bar and cursor verified.
- Path prefix: `PATH_PREFIX=/advegen-main/` produces `/advegen-main/` in `manifest.webmanifest`, the manifest link and internal URLs.

### Verification log, 4 December 2026 scroll and motion pass

- `npm run check` (brand guard, build and `html-validate`): pass. CSS is 65,644 bytes minified (64.1 KB, 12.2 KB gzip); JS is 4.6 KB gzip.
- Desktop at 1440x900: inner height 900, cover 852, `#studio` top 900, document height 2286, no horizontal overflow. After scrolling to the index, the rail spans 0 to 900 and the progress hairline reads `scaleX(0.55)`.
- Phone at 390x844 with touch emulation: cover 788 below the 56 px bar, index top 844, document height 2550, no horizontal overflow.
- Start close: opacity 0.23 at 40 ms, near 0 at 160 ms, `open:false` at 180 ms. Under reduced motion it closes immediately with no `is-closing` class.
- Start drag still works after the close change (`left 890`, `top 180`, stored) and the close control, Escape and backdrop all route through the same exit.
- Cover entrance runs once after boot; the `cover-ready` class is present on repeat and no-JS loads without a boot.
- Scroll cue: 2400 ms loop under normal motion and `animation: none` under reduced motion.
- No JS: Start hidden, cover 852, index at 900, document height 2286; the index, CTA and footer are present and readable.
- Three-line menu: panel and row stagger run on open only; Escape closes, body lock clears and focus returns to the summary.

---

## 13. Files changed in Phase 1

| File | Change |
|---|---|
| `src/_includes/partials/start-menu.njk` | New seven-place launcher |
| `src/_includes/partials/index-drawer.njk` | Renamed to “Index / Site”, switch to Start |
| `src/_includes/partials/header.njk` | Start trigger in the top bar |
| `src/_includes/layouts/start.njk` | Start in the tape, mobile bar and rail; safe-area rows |
| `src/_includes/layouts/base.njk` | Includes the Start menu |
| `src/_data/site.json` | `startMenu` entries with status |
| `src/_data/pathPrefix.js` | Normalised path prefix for the manifest |
| `src/manifest.njk` | Path-aware web app manifest |
| `src/assets/ts/main.ts` | Dialog controller, Start window drag and clock, scroll progress, pointer flairs |
| `src/assets/css/frame.css` | Start menu, triggers, safe areas, dialog lock |
| `src/assets/css/components.css` | Motion tokens use, page transitions, scroll rise, pointer, press |
| `src/assets/css/tokens.css` | Motion tokens |
| `src/assets/css/base.css` | Tap highlight, touch-action |
| `src/_includes/partials/head.njk` | Manifest link, `viewport-fit=cover` |
| `src/work.njk` | `#fit` anchor |
