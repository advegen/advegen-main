# ADR-0012: Scrollable home, closing menu and entrance motion

Status: accepted (2026-12-04) · Extends [ADR-0010](0010-icon-led-cover.md) and [ADR-0011](0011-movable-start-window.md)

Context:
ADR-0010 reduced the home to one icon, one line and one action, and deliberately left it as a single non-scrolling cover. In use that created two problems. The page had no way to scroll at all, so a visitor who wanted proof of what the studio does had to leave the home to find it, and the cover handed off from the boot overlay to a still frame. Separately, the Start menu animated open but disappeared instantly on close, so the window's exit contradicted its chrome. The request was to let the site scroll beyond the landing viewport, add a close animation to Start and add a few more animations across the site. The constraints did not change: flat geometry, `0px` radius, 1 px hairlines, no gradients, shadows or glow, transform/opacity/colour motion only, and full reduced-motion and no-JS fallbacks.

Decision:
Keep the cover as the exact first viewport, continue the home into a studio index, and make both menus and the cover animate in and out as one system.

- **Scrollable home.** `<main>` now holds the cover stage followed by a `.home-index` section on the Mist field: a section head, four rows generated from `services.pillars` (number, icon, name, note, arrow, linked to `/services/#id`) and two foot links. The shared CTA band and footer are mounted after `<main>`, so the home now ends like every inner page. The cover is still `calc(100dvh - var(--tape-top))` and remains the first viewport at every tested size.
- **Sticky rail.** The left rail moves from a fixed-height flex child to `position: sticky; top: 0; height: 100dvh`, so the brand mark, axis label and contact link stay in view while the index scrolls. On mobile the rail is hidden and the cover height subtracts the 56 px bar and the safe-area inset.
- **Scroll cue.** The cover carries a `SCROLL` cue in lilac, absolutely placed bottom-right on desktop and centred on phone, linking to `#studio`. A 1 px line holds a short bright segment that travels down on a 2400 ms loop. It is hidden on short desktop viewports and on reduced motion it stays static.
- **Cover entrance.** When the boot overlay is removed, `main.ts` adds `cover-ready` to the root. The icon, headline, action and cue then rise 14 px and fade in over 480 to 520 ms with 60 ms steps. On repeat visits, no boot and no-JS the class is added immediately, so the same entrance plays once and never blocks reading.
- **Start close.** `bindDialog` now routes every close path through a `closing` flag: Escape, the close control, a backdrop click and link activation add `is-closing`, wait 180 ms while `dialog-out` fades and drops the window 6 px, then call `dialog.close()`. Under reduced motion the close is immediate. Reopening cancels the timer and clears the class.
- **Row stagger.** Start rows rise 6 px over 220 ms with 18 ms steps. The three-line menu panel drops 4 px, and its full-screen rows rise 8 px over 240 ms with 20 ms steps. Stagger runs on open only; the close is a single fade.
- **Index reveal.** The four home rows reuse the existing IntersectionObserver reveal: `.reveal-js` offsets them 0.75rem, the observer settles them with 45 ms steps when the section enters, and they are already settled at load if visible.

Consequences:
Easy: the home now answers "what does the studio do" without a click, and the services page keeps the deep detail; the cover stays the whole first screen, so the icon-led statement is preserved; every exit and entrance matches its entrance; all motion is native CSS plus the existing observer, with no dependency. The rail now expresses place on a long home page.

Hard: the home is no longer the one route with no scroll range, so the progress hairline appears there and the docs must stop saying otherwise; `section[id] { scroll-margin-top }` in the pages layer overrides the frame layer, so the home index needs an explicit `.start-body .home-index { scroll-margin-top: 0 }` or the anchor lands 136 px low; the close animation means `dialog.close()` is delayed, so `closing` must guard against double closes and must be cleared on the native `close` event and on reopen. CSS grows to about 64.1 KB minified (12.2 KB gzip), which is why the documented budget moves from 60 KB to 66 KB.

Alternatives rejected:
- Add content inside the cover instead of below it: rejected because it re-creates the panel stack ADR-0010 removed and shrinks the icon.
- Duplicate the services page below the cover: rejected because it doubles content and competes with `/services/`; the index links out instead.
- Keep the home unscrollable and put the index behind a click: rejected because the request was a scrolling site and because discovery should not need a menu.
- Fade Start on close without delaying `close()`: rejected because the dialog left the top layer immediately and the animation never showed.
- Animate the index rows on scroll with a second observer: rejected because one observer path already exists and a second would risk drift and double settling.
- Animate layout properties for the cue or the rows: rejected by the brand motion rules; only transform, opacity and colour move.
