# 2026 brand kit adoption

Status: in progress, applied one step at a time.

## Source

`Advegen Brand-Kit - Finalized - 2026.pdf`, supplied on 4 December 2026. It replaces the earlier kit as the authority for logo, colour and type. The text of the kit is unchanged from the previous version. The new material is vector artwork: the primary and reverse lockups are drawn, not raster.

Rules taken from the kit:

- Palette: `#43225E`, `#4F2B62`, `#2D133D`, `#C1A4D2`, `#F3F0F6`, `#1C1A1F`, `#FFFFFF`.
- Type: League Spartan for display, Manrope for text. Body 18 px at 1.65, label 14 px uppercase.
- Lockups: horizontal, with the mark inline at the left of the wordmark and the tagline aligned beneath. The icon alone is for small formats. Minimum lockup width 96 px.
- Tagline: "Branding built on strategy."

## Already compliant

The site's tokens, type scale, flat surfaces, hairline borders and tagline already matched the finalized kit. No colour or type token changed in this pass. The only real gaps were that the horizontal lockup was unused and the boot and home rail still said "Strategy-led branding".

## Artwork

`src/assets/img/brand/logo-lockup-reverse-1206.png`

- 1206x304 RGBA, 21,954 bytes, transparent background.
- White mark and wordmark, lilac `#C1A4D2` tagline.
- Extracted from page 3 of the PDF at 450 dpi by matting the flat `#2D133D` panel onto transparent pixels and keeping the two foreground colours. Nothing was redrawn, retyped or traced, so the letterforms and tracking are the kit's.

`src/assets/img/brand/logo-icon-reverse-1991.png`

- 1991x1788 RGBA, 81,700 bytes, transparent background.
- The standalone reverse icon in white, with no wordmark or tagline.
- Extracted from the middle Mist panel on page 3 at 900 dpi, projected onto the Deep Purple `#2D133D` plate to recover the alpha, then trimmed. No redraw.

The lockup serves the boot, the footer and the Open Graph cards. The reverse icon serves the home cover. The primary lockup and primary icon will follow the same process when they are needed, on white or Mist.

## Sizing

- Kit minimum: 96 px wide. At that width the tagline is decorative, not readable.
- Boot: `min(88vw, 26rem)`, centred, with the tagline at roughly 14 px. That is the only place the tagline is the message.
- Footer: `15rem` (240 px). The tagline's cap height is 43 px in the 1206 px artwork, so 15 rem renders caps at 8.6 px, about 11.9 px type, which stays readable at 390 px. At 200 px it falls to 7.1 px and softens.
- The accessible name is `Advegen`. The tagline is treated as decoration in the footer because the rail already states it.
- Home cover: `clamp(15rem, 40vw, 30rem)` (240–480 px), centred on `#2D133D`, with short viewports capped at `min(23vh, 15rem)` and landscape phones at `clamp(64px, 14vh, 120px)`.

## Open Graph cards

- `scripts/og.mjs` renders nine 1200x630 cards. The top-left wordmark is now the reverse lockup at 240 px, not the string "Advegen" set in League Spartan.
- The old card rebuilt the wordmark in another typeface, which the kit's do-not list forbids. The artwork now comes from the same extraction as the boot and the footer.
- The card field stays `#43225E`. The kit's surface page names that colour Advegen Purple and shows the reverse lockup on it, so the card is compliant even though the usage page lists white, Mist and Deep Purple.
- Card copy, kicker, rule and footer line are unchanged. The lockup adds the official tagline, which is legible at 1200 px and decorative at thumbnail size.

## Steps

| Step | Scope | State |
|---|---|---|
| 1 | Boot and home rail use the official reverse lockup and tagline | Live, source `37d4f7c` |
| 2 | Footer brand becomes the same lockup at 15 rem | Live, source `14afb54` |
| 3 | Open Graph cards use the reverse lockup instead of a typeset wordmark | Live, source `d7e37bc` |
| 4 | Home cover: reverse icon at 240–480 px, cover reduced to one statement and one action | This commit |

## Verification

- Footer lockup: `naturalWidth` 1206, 240x60.5 CSS px at 320 to 1920, container offset 0, no horizontal overflow.
- Contrast on `#2D133D`: wordmark 16.5:1, lilac tagline 7.47:1.
- Root font at 20 px and 24 px on a 320 px viewport: the image scales down with the reset's `max-width` and does not overflow.
- Open Graph cards: nine files at 1200x630, no clipped headline. The lockup sits 64 px from the top and 72 px from the left, above the clear-space minimum of one cap height (30.4 px at 240 px wide).
- Home cover: icon natural width 1991, rendered 224 px at 320, 240 px at 390, 307 px at 768, 410 px at 1024 and 480 px at 1440 and 1920. `documentElement` never scrolls wider than the viewport.
- Cover contrast on `#2D133D`: white H1 16.5:1, lilac second line 7.47:1, deep button text on white 16.5:1.
- 200% root font at 390 px: the mobile bar wraps to two rows, the mark stays visible, no horizontal overflow, and the page scrolls to 897 px rather than clipping.
- `npm run check` passes: brand guard, build and HTML validation.

## Open points

- The kit supplies artwork as a PDF, not as separate SVG files. The site still ships PNG because raster is what the pipeline produces from the PDF. Ask for SVG exports before any large-format or print use.
- Decide whether the footer should keep the full lockup or drop to mark plus wordmark. The full lockup costs about 32 px of footer height on every inner page.
- The home card sets "Branding built on strategy." as its headline while the lockup repeats the tagline. That reads as emphasis at full size and vanishes at thumbnail size, but a different home headline would remove the duplication.
- The home cover no longer carries service links above the fold. Discovery now depends on the three-line menu and Start; keep the menu list current.
- The cover icon is 81.7 KB of PNG. It is preloaded and served at up to 480 CSS px, so a retina screen at 2x uses the full 1991 px source; an AVIF or SVG export would cut the weight.
