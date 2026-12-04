# Motion, mobile overlap and launch audit, 4 December 2026

**Status:** implemented in this pass and committed locally. Not yet pushed to the Pages
mirror.

Build audited: `f2720ef` served from `_site` at `http://127.0.0.1:8080`, Chrome 152.
Geometry, links, headers, canonical and form state were checked against the live mirror;
throttled performance, axe-core and overflow checks used the identical local build.

## Harsh scores before the fixes

| Area | Score | Note |
|---|---|---|
| Brand | 8.5 | Palette, type and voice hold together |
| Mobile | 3.0 | Sticky headings overlapped body text on two routes |
| Desktop | 6.0 | Content drifted while it was being read |
| Motion | 4.0 | The boot left a light gutter and started late |
| Performance | 9.5 | LCP 864 to 888 ms, CLS 0, TBT 0 ms under 1.6 Mbps and 4x CPU |
| Accessibility | 8.0 | axe-core 0, keyboard and reduced motion pass |
| SEO | 8.0 | Three metadata strings ran long |
| Conversion | 5.5 | The form is offline until the Web3Forms key is set |
| Code | 7.5 | Dead header rules and duplicated motion paths |
| **Overall** | **6.4** | Strong build, two visible layout defects |

## What was wrong and what changed

### C-01: mobile sticky overlap

`.pillar-head` was `position: sticky` at every width, but the services layout only
becomes two columns at 900 px. Below 900 px the heading stayed at 104 px while the body
scrolled underneath. At 390 px the actual box intersection was 173 px, six lines of
text. `.contact-aside` had the same defect with a 960 px breakpoint and a 520 px
intersection at 390 px.

Both sticky rules now sit inside the media query that creates the two-column layout, so
the elements are static whenever they are stacked. No guard rules are needed.

- `src/assets/css/pages.css`: `.pillar-head` moved into `@media (min-width: 900px)`;
  `.contact-aside` moved into `@media (min-width: 960px)`.

### H-01: desktop content moved while loading

The `animation-timeline: view()` block translated `main > .section > .container` from
`cover 0%`, which includes content already on screen. Measured offsets at load were
5.66 px on services and 9.84 px on team, with no equivalent drift on mobile.

The scroll-timeline block and the unused `.reveal` rule were removed. One
IntersectionObserver path now runs in every browser. Containers at or above the
viewport are marked `is-revealed` before `reveal-js` is added, so nothing already on
screen ever receives the offset.

- `src/assets/css/components.css`: timeline and keyframes removed.
- `src/assets/ts/main.ts`: observer runs regardless of timeline support; class order
  reversed.

### H-02: light strip in the boot gutter

`.boot` is `position: fixed; inset: 0`, so it covers the 1426 px content box, not the
1440 px viewport. The custom scrollbar track was explicitly light, leaving a 14 px
strip at the right edge for the whole boot.

The gutter is now painted `--deep` while the boot is present. The selector is scoped to
`html.has-js`, which `theme.js` adds in the head before first paint, so a no-JS visitor
keeps the normal light scrollbar after the CSS-only boot hides itself.

- `src/assets/css/vision.css`: dark `scrollbar-color` and webkit track/thumb rules.
- `src/assets/ts/theme.ts`: `has-js` set at the top of the head script.

### H-03: boot asset and timing

The boot used the 160 px mark, which was not preloaded, while the 512 px mark was
preloaded for the hero. Under 400 kbps the mark could arrive after its animation slot.

The boot now reuses the preloaded 512 px asset, so it adds no request. The fade starts
at 900 ms and runs 200 ms; `main.ts` removes the node at 1300 ms at the latest. Slow,
2G, 3G and save-data connections skip the overlay instead of showing a dark frame.

- `src/_includes/partials/boot.njk`, `src/assets/css/vision.css`,
  `src/assets/ts/main.ts`.

### M-01 to M-05

- Team title trimmed to 50 characters and description to 151. Services title trimmed to
  56. Brandvegen description trimmed to 153.
- Maskable 192 and 512 icons generated from the white mark on `#43225E`, with the mark
  inside the central safe zone, and added to the manifest.
- `/thanks/` now carries `noindex`.
- Footer and the mobile menu panel use `max(padding, env(safe-area-inset-bottom))`.
- Dead `.site-header` and `.header-cta` rules removed.

## Verification after the fixes

- `.pillar-head` is static at 320, 360, 390, 430, 768 and 899, sticky from 959 up.
  `.contact-aside` is static through 959, sticky from 960 up.
- The sticky overlap scan returns no `.pillar-head` or `.contact-aside` hits at 320,
  390, 768, 899 or 959. The only remaining hits are the opaque topbar and service index,
  which are meant to cover content that scrolls beneath them.
- Services and team containers in view at load are settled at 1440 and 390, with
  `reveal-js` present and no in-view translate.
- At t+350 ms the boot shows `logo-reverse-512.png` at `naturalWidth` 512, the
  scrollbar track computes to the deep colour, and the right edge pixels are dark. The
  node is gone by t+1550 ms.
- A forced `effectiveType: "2g"` removes the boot before first paint.
- `npm run check`, `html-validate` and `npx tsc --noEmit` pass.

## Remaining, outside this pass

- `WEB3FORMS_ACCESS_KEY` is still unset, so production renders the offline contact
  fallback and collects nothing. Setting it is a repository secret step.
- GitHub Pages can send HSTS but cannot set `frame-ancestors`,
  `X-Content-Type-Options` or `Permissions-Policy` at the response level. The meta CSP
  remains the only option on this host.
- The branch is committed locally and awaits an explicit push approval.
