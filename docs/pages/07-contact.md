# 07 Contact

**Route:** `/contact/`
**Layout:** `layouts/base.njk`
**Source:** `src/contact.njk`
**Title:** Contact: start a project

## Intent

One enquiry path for four intents: hiring Advegen, a brand collaboration, the Brandvegen cohort, and an agency partnership. The page also gives direct contact details so a form is never the only way in.

## Form

- Provider: Web3Forms, configured in `site.form`.
- The access key is a placeholder until launch: `REPLACE_WITH_WEB3FORMS_ACCESS_KEY`.
- Fields: name, email, company, intent (required radio), budget, timeline, message, consent.
- Validation is live and client-side, with `aria-describedby` error text. The form still submits normally without JavaScript.

## Intents

1. Hire Advegen
2. Brand collaboration
3. Brandvegen cohort
4. Agency partnership

## Direct contact

- Email: `hello@advegen.com` (placeholder until the mailbox exists).
- Phone: `+92 316 2821983`.
- WhatsApp link from `site.whatsapp`.

## Notes

- Budget and timeline use en dashes in the option labels, not em dashes.
- The form is behind a data-driven adapter; swapping the provider means changing `site.form`, the endpoint and the hidden fields together.
