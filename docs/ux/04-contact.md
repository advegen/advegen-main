# UX Spec — Contact (`/contact/`)

**Page index:** 04 · **Status:** built · **Last verified:** 2026-12-02

## 1. Goal & metric
**Goal:** collect a qualified, specific brief with minimum friction and honest consent.
**Metric:** form completion ≥ 2% of page visitors; client-side validation errors < 20% of submits; zero spam reaching the inbox.

## 2. Mental model
**Before:** "Is this a form or a sales trap?"
**After:** "I know what to write, what happens next, and that a human reads it."

## 3. Wireframe (text)
1. Intro — H1 "Start with the problem."
2. Two-column layout:
   - Left aside — direct contact, response-time notice, "what happens next" 3 steps
   - Right — project enquiry form
3. Form order — intent (3 segmented tabs) → name/email → company/website → budget/timeline → message → consent → submit
4. Status line under submit

## 4. Hierarchy
**First:** the intent choice — it frames the whole enquiry. **One action:** send the enquiry. Direct email/phone stay visible for people who will not use a form.

## 5. Responsive
Two columns above 860px; the aside stacks above the form under 860px so intent and direct contact are seen first. Inputs go full width; the two-up rows become one column under 600px.

## 6. States
- Default: empty fields, required markers visible, consent unchecked; the three intent tabs share one 1px charcoal border.
- Selected intent: the segment fills Advegen Purple with white text; its description stays available to assistive technology.
- Invalid on submit: inline error text under each failing field, focus moved to the first error, `aria-describedby` wired.
- Submitting: button disabled, status reads "Sending…".
- Success: status confirms inline, form reset; no redirect. `/thanks/` remains a direct/fallback page.
- Network/server error: status explains and surfaces the direct email as fallback.
- JS off: native validation + provider confirmation page; noscript notice explains the difference.
- Honeypot filled: silently rejected server-side by the provider.

## 7. Motion
None beyond global view transitions and the button's normal hover. No animated success confetti.

## 8. Copy constraints
- "Reply within two working days" is a promise only if kept; otherwise change it.
- Never imply a client relationship before one exists.
- Consent sentence must name the privacy policy and the purpose (respond to enquiry).
- Error copy is plain and actionable, never blaming.

## 9. A11y acceptance
Every input has a visible label; the intent group uses `fieldset` + `legend`; each radio keeps a real `<input>` (visually hidden, not removed) inside its label; the checked segment is not colour-only because the radio state is programmatic; errors are text, not colour; status is `role="status" aria-live="polite"`; `aria-describedby` links hints and errors; focus returns to the first invalid field; keyboard order matches visual order; inputs use a 2px purple focus outline at 2px offset; contrast AA in all states.

## 10. Risks
- Budget bands in PKR may not fit international buyers. Mitigated by "Prefer not to say" and a mixed band list; revisit when international volume is known.
- Spam volume at a free tier (~250/mo). Mitigated by honeypot + provider captcha; watch the quota.
- Placeholder access key blocks real submissions until provisioned.
