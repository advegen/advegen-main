# Website enhancement plan

**Status:** Draft for approval, updated December 2026
**Baseline:** 9 public routes, Eleventy static build, GitHub Pages, full-screen five-page index plus a bottom Start menu, four-pillar service scorecard with a separate content map, light/dark themes. Navigation audit complete; 0 broken links or hashes.

> **December 2026 update:** The site was simplified after this plan was first written. The Index drawer and the separate About, person and project detail routes are gone. Work now carries Emplowise, Brandvegen, an open place for the next project, and the AWS Community Day Karachi 2026 as the previous project. Sections below that assume the old route set are retained as planning history; current routes are listed in [../README.md](../README.md).

**Goal:** Turn a well-built site into a credible, findable, converting studio site: then add the premium interaction layer without weakening speed, accessibility or honesty.

**Non-negotiables:** Brand Kit values only; no invented proof, clients, metrics or awards; no framework; static-first with no essential content behind JavaScript or WebGL; no scroll hijacking; motion always has a reduced-motion branch.

---

## 1. What is already strong

- A distinctive editorial system with a real information hierarchy, not a template.
- Link-first navigation that survives no-JS and missing `showModal`.
- Accessible dialogs, focus return, reduced-motion handling and a genuine no-JS path.
- A four-pillar service scorecard that explains the offer as a hierarchy instead of listing five equal cards, with content marketing kept on its own map.
- Honest Work copy: no borrowed credibility.
- Documented UX, page specs, ADRs, screenshots and an operations runbook.

## 2. What holds it back

| Area | Gap | Consequence |
|---|---|---|
| Launch | Web3Forms key and `hello@advegen.com` are unprovisioned; custom domain is not connected; Decap CMS is opt-in and cannot reach the deploy. | The site now degrades honestly (WhatsApp/phone fallback, no dead email, no `/admin`), but enquiries, email and the real domain still need provisioning. |
| Proof | No client case studies with permission; Work shows only Advegen's own projects. | A prospect cannot judge delivery quality or outcomes. |
| Service depth | All four pillars and their 16 services are anchors on one page, now with a sticky on-page index and a scorecard. | Weak search-intent matching; no per-service metadata, schema or share image. |
| IA ambiguity | Brandvegen has no route; “Brands enhanced by Advegen” and “On-going projects” share one anchor. | The Start menu promises destinations the site cannot yet prove. |
| Measurement | GoatCounter is installed but disabled. | No baseline for enquiries, conversion or content decisions. |
| Editorial | The Brand Breakdown series is referenced but `/resources/` does not exist; `llms.txt` mentions editorial. | A claim without a surface. |
| Interaction | Phase 3 orb and Phase 4 3D accents are specified, not shipped. Shipped: native pointer, short menu motion, scroll reveals, a draggable Start window, a Karachi clock, scroll progress and fine-pointer magnetic/tilt flourishes. | The frame is no longer static, but the service hierarchy is still flat. |
| Quality gate | CI has no axe/Lighthouse smoke test. | Accessibility and performance regressions are found manually. |
| Operations | Backups are manual; repository descriptions are empty; four public repos are empty shells. | Recovery and organisation legibility depend on memory. |

---

## 3. Workstreams

### L: Launch readiness (do first)

| ID | Outcome | Actions | Acceptance |
|---|---|---|---|
| L-01 | Working enquiries | Create the Web3Forms key, add it as the `WEB3FORMS_ACCESS_KEY` repository secret, restrict it to the production domain, then test success, validation failure, provider failure and no-JS submission. The form is already gated: without a key, contact shows a WhatsApp and phone panel instead of a dead form. | A real submission arrives by email; the fallback path is visible. |
| L-02 | Live mailbox | Provision `hello@advegen.com` (or change `site.email` everywhere), test send/receive and SPF/DKIM/DMARC. Until then `emailIsPlaceholder` hides every email link and shows WhatsApp instead. | No placeholder address remains in pages, schema or docs. |
| L-03 | Custom domain | Add `CNAME`, set `PATH_PREFIX=/`, set `SITE_URL=https://advegen.com`, enable Enforce HTTPS, keep the Pages URL as an alias. | `https://advegen.com` serves the site; canonicals, sitemap and OG URLs match. |
| L-04 | CMS decision | Keep `/admin` opt-in behind `CMS_ENABLED` (already the default), or deploy an OAuth proxy and a write path that can reach the `advegen-main` mirror. | `/admin` authenticates and can publish, or stays absent by default; no half-working surface ships. |
| L-05 | Launch checklist | Turn `docs/operations/backup.md` into a checked launch runbook: DNS, TLS, forms, analytics, 404, redirects, sitemap, robots, `llms.txt`. | A second person can execute the launch from the document alone. |

### C: Content and proof

| ID | Outcome | Actions | Docs |
|---|---|---|---|
| C-01 | Brandvegen boundary | Decide: public route on this site, separate site, or deferred. If public, write positioning, offer, proof and CTA; if deferred, keep the `In build` row and stop implying more. | New ADR + page brief |
| C-02 | Brand lists | Define “Brands we want to work with” as a fit profile (not a public target list) and “Brands enhanced by Advegen” as projects with permission. Rename or split the Start rows to match. | Update `site.json`, Start menu spec |
| C-03 | Permissioned proof | Secure two or three client case studies with written permission: baseline, decision, result, constraint, quote if allowed. If no client proof exists, publish the studio's own projects as the honest substitute and say so. | Case-study template + Work spec |
| C-04 | Editorial decision | Publish two or three Brand Breakdowns at `/resources/`, or remove the editorial claim from Work and `llms.txt`. | Editorial spec or copy change |
| C-05 | Service narratives | One page-level narrative per service: who it is for, problem, work, deliverables, outcome, boundaries, starting point. No guaranteed rankings or AI placement. | Five content briefs |
| C-06 | Booking or form | Decide whether a booking link earns its place. If yes, wire a privacy-respecting provider into `site.booking`; if no, remove the dead config. | Contact spec update |
| C-07 | Language honesty | Either publish an Urdu surface or narrow `availableLanguage` to English. | Schema + docs |

### S: Service pages and search

| ID | Outcome | Actions | Acceptance |
|---|---|---|---|
| S-01 | Dedicated service routes | Create `/services/branding/`, `/services/brand-visibility/`, `/services/brand-management/`, `/services/brand-marketing/` and `/services/content-marketing/`. Keep the scorecard as the overview and link every pillar. | Each route has unique title, description, H1, proof boundary, CTA and `Service` schema. |
| S-02 | Structured data | Add `BreadcrumbList` to inner routes, `FAQPage` only where real Q&A exists, and `Service` per route. | Rich Results test passes; no invented FAQ. |
| S-03 | Social images | Produce per-page OG images (services, Work, Muhammad Ali, Index) using the brand system. | Each share preview has the right title and image. |
| S-04 | Internal linking | Link service pages from the scorecard, Start menu, site index, footer and relevant project pages. | Every new route is reachable within two clicks. |
| S-05 | Sitemap truth | Add explicit `updated` front matter; include new routes; keep aliases and system pages out. | `lastmod` reflects real edits. |
| S-06 | AEO surface | Keep `llms.txt` synchronised with new routes; add answer-first summaries and entity-consistent facts. | No claim on `llms.txt` lacks a page. |

### O: Phase 3 orb

| ID | Outcome | Actions | Acceptance |
|---|---|---|---|
| O-01 | Accessible hierarchy view | Build the orb as SVG/CSS over the existing scorecard table, not instead of it. Logo at centre, Branding as purview, the four pillars on the inner orbit and services on the outer orbit. | With CSS/JS off, the page is a complete scorecard table. |
| O-02 | Interaction model | Hover/focus/tap opens a side panel; nodes are real links; keyboard order follows the list; no focus trap. | Keyboard and screen-reader users can reach every node. |
| O-03 | Motion budget | Orbit pauses off-screen; reduced motion shows a still, legible diagram; no canvas text. | 60 fps on a mid-range Android or the orbit pauses. |
| O-04 | Placement | Recommend `/services/` as the canonical home of the orb, with a static preview or link on the home page. Do not make it the LCP element. | H1 remains first; LCP is unaffected. |
| O-05 | View toggle | “Diagram / List” toggle persisted per session; list is the default on small screens and reduced motion. | No content is available only in the orb. |

### X: Phase 4 and native refinements

| ID | Outcome | Actions | Acceptance |
|---|---|---|---|
| X-01 | 3D depth, cheaply | Pointer tilt on the orb and cover mark using CSS transforms; no WebGL. | Transform-only, no layout shift, off for coarse pointers and reduced motion. |
| X-02 | Optional WebGL field | Only if O-01…O-05 pass: lazy import, ≤120 KB gzip, feature-flagged, static fallback. | Budget gate and fallback verified; otherwise cancel. |
| X-03 | Native polish | Haptics on menu open where supported; install prompt timing; gesture audit. | No unsolicited prompt; no vibration without support. |
| X-04 | Offline decision | Decide explicitly for or against a service worker; document cache invalidation and failure modes either way. | ADR recorded; no accidental stale site. |

### Q: Quality, performance, accessibility

| ID | Outcome | Actions |
|---|---|---|
| Q-01 | Automated smoke tests | Add axe-core or Lighthouse CI for `/`, `/services/`, `/contact/` and the open Index drawer at 390 and 1440. |
| Q-02 | Browser matrix | Verify current Chrome, Safari, Firefox and an iOS in-app webview; confirm no-JS and `showModal` fallbacks. |
| Q-03 | Contrast and forced colors | Add `prefers-contrast` / `forced-colors` handling where the token system makes it cheap. |
| Q-04 | Form hardening | Add Web3Forms spam filtering or Turnstile if volume warrants; keep the email fallback. |
| Q-05 | Performance budget | Keep JS ≤12 KB gzip before the orb, CSS ≤20 KB gzip; measure the orb separately. |
| Q-06 | Link and claim audit | Scheduled check for broken links, stale claims, placeholder copy and `REPLACE_WITH` strings. |

### D: Documentation and operations

| ID | Deliverable | Contents |
|---|---|---|
| D-01 | Repository map | [repositories.md](../operations/repositories.md): every repo, role, visibility and flow. |
| D-02 | ADRs | Brandvegen boundary, service-page architecture, orb integration, analytics/consent, offline decision. |
| D-03 | Content briefs | One per new page: audience, search intent, proof, claims, CTA, schema, internal links. |
| D-04 | Launch runbook | Domain, DNS, TLS, forms, mailbox, analytics, CMS, rollback. |
| D-05 | QA checklist | Navigation, keyboard, no-JS, reduced motion, 320/390/768/1024/1440, forms, links. |
| D-06 | Changelog | User-facing changes per release, linked to commits and screenshots. |
| D-07 | Doc freshness rule | Every PR states which docs changed; page docs and screenshots update with the page. |
| D-08 | Repo hygiene | Descriptions, topics, READMEs for placeholders; archive anything unused. |

---

## 4. Sequence

| Stage | Scope | Depends on |
|---|---|---|
| **1. Launch** | L-01…L-05 | Web3Forms account, mailbox, DNS access |
| **2. Proof and IA** | C-01…C-04, C-07 | Client permissions, Brandvegen decision |
| **3. Service depth** | C-05, S-01…S-06 | Approved service narratives |
| **4. Orb** | O-01…O-05 | Services scorecard stable; design sign-off |
| **5. 3D and native** | X-01…X-04 | Orb acceptance criteria |
| **6. Continuous** | Q-01…Q-06, D-01…D-08 | Runs alongside every stage |

Stages 2, 3 and 4 can overlap. Stage 1 is not optional and should not wait for the orb.

## 5. Measures

- **Primary:** qualified enquiries per month; enquiry completion rate; reply time.
- **Content:** organic impressions and clicks for each service intent; AI citation checks for the studio's core facts.
- **Experience:** LCP < 2.0 s on 4G mobile; CLS < 0.02; no long tasks on load.
- **Accessibility:** zero serious axe findings on the four smoke routes; keyboard path complete.
- **Honesty:** zero unverified client names, metrics or awards; zero placeholder values in production.

Enable analytics before stage 2 so the baseline exists.

## 6. Decisions needed

1. Brandvegen: own site, route on Advegen, or deferred?
2. Can two or three client case studies be published with permission?
3. Do “target brands” become a public fit profile or stay a private list?
4. Editorial: publish Brand Breakdowns now or remove the claim?
5. Is a booking link wanted, or is the form the only conversion path?
6. Urdu: publish a surface or remove the language claim?
7. Does the CMS stay, with an OAuth proxy, or leave the public build?

## 7. Definition of done for the enhancement

- The site runs on the custom domain with working forms and a real mailbox.
- Every Start destination either resolves to a real page or is explicitly marked as not yet available.
- At least one form of permissioned proof exists, or the absence is stated plainly.
- Service pages answer their intent and are reachable from the scorecard.
- The orb is an enhancement over a complete, keyboard-readable list.
- CI catches broken links, accessibility regressions and brand violations.
- Every page has current UX/page docs; every release has a changelog entry and a screenshot set.
