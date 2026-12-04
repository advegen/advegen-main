# Screenshot gallery

Captured from the current build with headless Chrome. Desktop shots are light theme at 1440x1000 unless noted. Phone shots are 390x844, light theme, recaptured on 4 December 2026 after the [mobile reflow audit](../audit/2026-12-04-mobile-audit.md).

## Pages

| Page | Desktop | Phone |
|---|---|---|
| Home | [home.png](home.png) | [home-mobile.png](home-mobile.png) |
| Meet Advegen | [meet-advegen.png](meet-advegen.png) | |
| Meet the team | [team.png](team.png) | [team-mobile.png](team-mobile.png) |
| Services | [services.png](services.png) | [services-mobile.png](services-mobile.png) |
| Work | [work.png](work.png) | |
| Brandvegen | [brandvegen.png](brandvegen.png) | |
| Contact | [contact.png](contact.png) | [contact-mobile.png](contact-mobile.png) |
| Privacy | [privacy.png](privacy.png) | |
| Thanks | [thanks.png](thanks.png) | |
| 404 | [404.png](404.png) | |

The home cover is the first viewport; the section that follows it is captured separately as [home-index.png](home-index.png), desktop at 1440x1000.

## Navigation

| Surface | Light | Dark | Phone |
|---|---|---|---|
| Three-line menu | [menu.png](menu.png) | | [menu-mobile.png](menu-mobile.png) |
| Start menu | [start-menu.png](start-menu.png) | [start-menu-dark.png](start-menu-dark.png) | [start-menu-mobile.png](start-menu-mobile.png) |

## Dark theme

| Page | Screenshot |
|---|---|
| Home | [home-dark.png](home-dark.png) |
| Contact | [contact-dark.png](contact-dark.png) |
| Start menu | [start-menu-dark.png](start-menu-dark.png) |

To recapture, build the site, serve `_site`, start headless Chrome with a remote-debugging port, and drive it through the DevTools protocol. The capture script used for this gallery lives outside the repository; any CDP or Playwright harness works. Use 390x844 with an iPhone user agent and touch emulation for the phone shots.
