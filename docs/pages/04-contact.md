# Page Doc — Contact (`/contact/`)

**Page index:** 04 · **Template:** `src/contact.njk` · **Behaviour:** `src/assets/ts/contact.ts`
**Last verified:** 2026-12-02
**Screenshot:** [desktop](../screenshots/contact.png)

## 1. Purpose
Convert a specific brief into an enquiry, set response expectations, and collect consent — without a sales funnel.

## 2. Audience & entry points
Founders and marketing leads arriving from `/work`, `/services`, the header CTA, project pages, and the footer "Start a project".

## 3. Content source
| Claim | Source |
|---|---|
| Three intents | Brief: hire, brand collaboration, agency partnership |
| Response time | Studio commitment (copy, not data) |
| Direct contact | `site.json` (`email`, `phone`, `whatsapp`, `socials`) |
| Data handling | `/privacy/` + Web3Forms |
| Budget bands | Placeholder bands pending real pricing |

## 4. Structure
Intro → contact layout (aside + form) → form → JS enhancement.

## 5. Components used
`.page-intro`, `.contact-layout`, `.contact-aside`, `.contact-list`, `.notice`, `.row-list`, `.form-panel`, `.form`, `.fieldset`, `.intent-tabs`, `.choice`, `.field`, `.form-row--2`, `.hint`, `.error-text`, `.consent`, `.honeypot`, `.btn`, `.form-status`.

## 6. Data contract
- `site.form.endpoint` → `<form action>`; `site.form.accessKey` → hidden `access_key`.
- Field names consumed by `contact.ts`: `intent`, `name`, `email`, `message`, `consent`, plus `botcheck` honeypot.
- Validation rules: intent required; name ≥ 2; email valid; message ≥ 20; consent required.
- Submit: `fetch(endpoint, {method:"post", body: FormData})`; success when `result.success === true`.

## 7. States
Default · invalid (per-field, described inline) · submitting (button disabled) · success (form reset + inline status; `/thanks/` is a direct/fallback page) · error (direct email fallback) · no-JS (native validation and post, provider confirmation) · spam (provider reject).

## 8. Accessibility
Labels + `fieldset/legend`; the intent control is three real radios in three flat segments (the input is visually hidden, not removed), so arrow keys and `checked` state still work; `aria-describedby` on name/email/message, the intent fieldset and consent; `aria-invalid` on the invalid control/group; error `<p hidden>` toggled; `#form-status` is `role="status" aria-live="polite"`; submit is a real `<button>`. The script sets `noValidate` only after it loads, so native checks still run without JS.

## 9. Performance
No images; a single small TS module bundled into the shared `main.js`. No third-party scripts — the provider is called only on submit.

## 10. SEO / AEO
- Title: `Contact — Start a project | Advegen`
- `ogType: website`; canonical via layout.
- Form is the conversion endpoint linked from every page's CTA; not itself indexed content beyond the intro.
- No `ContactPoint` schema claims beyond `email`/`telephone` already in Organization.

## 11. Open items
- Provision real `accessKey` (currently `REPLACE_WITH_WEB3FORMS_ACCESS_KEY`).
- Provision `hello@advegen.com` (currently `emailIsPlaceholder: true`).
- Replace PKR budget bands once pricing exists, or localise.
- Add provider captcha only if spam becomes a problem.

## 12. Changelog
| Date | Change |
|---|---|
| 2026-12-02 | Initial build; JS enhancement; honeypot; 3-intent model |
| 2026-12-02 | Intent selector converted to a 3-column segmented control per UI spec v1.0; flat inputs |
| 2026-12-02 | Unified JS validation with described errors; intent/consent clear correctly; native validation preserved for no-JS |
