type StatusState = "idle" | "sending" | "success" | "error";

const statusEl = document.querySelector<HTMLParagraphElement>("#form-status");
const form = document.querySelector<HTMLFormElement>("#contact-form");

function setStatus(message: string, state: StatusState): void {
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.dataset.state = state;
}

function setError(fieldId: string, messageId: string, visible: boolean): void {
  const field = document.getElementById(fieldId);
  const message = document.getElementById(messageId);
  if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
    field.setAttribute("aria-invalid", String(visible));
  }
  if (message) message.hidden = !visible;
}

function validate(): boolean {
  if (!form) return false;
  let ok = true;

  const intent = form.querySelector<HTMLInputElement>('input[name="intent"]:checked');
  const intentError = document.getElementById("intent-error");
  const intentField = form.querySelector<HTMLFieldSetElement>("fieldset.intent");
  if (!intent) {
    if (intentError) intentError.hidden = false;
    if (intentField) intentField.setAttribute("aria-invalid", "true");
    ok = false;
  } else {
    if (intentError) intentError.hidden = true;
    if (intentField) intentField.removeAttribute("aria-invalid");
  }

  const name = form.querySelector<HTMLInputElement>("#name");
  const nameOk = !!name && name.value.trim().length >= 2;
  setError("name", "name-error", !nameOk);
  if (!nameOk) ok = false;

  const email = form.querySelector<HTMLInputElement>("#email");
  const emailOk = !!email && email.validity.valid && email.value.includes("@");
  setError("email", "email-error", !emailOk);
  if (!emailOk) ok = false;

  const message = form.querySelector<HTMLTextAreaElement>("#message");
  const messageOk = !!message && message.value.trim().length >= 20;
  setError("message", "message-error", !messageOk);
  if (!messageOk) ok = false;

  const consent = form.querySelector<HTMLInputElement>('input[name="consent"]');
  const consentOk = !!consent && consent.checked;
  const consentError = document.getElementById("consent-error");
  if (consent) consent.setAttribute("aria-invalid", String(!consentOk));
  if (consentError) consentError.hidden = consentOk;
  if (!consentOk) ok = false;

  return ok;
}

if (form) {
  // Native validation stays for no-JS; the script takes over when it runs so
  // every field reports through the same inline, described error messages.
  form.noValidate = true;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!validate()) {
      setStatus("Please check the highlighted fields.", "error");
      const firstInvalid =
        form.querySelector<HTMLElement>('input[aria-invalid="true"], textarea[aria-invalid="true"], select[aria-invalid="true"]') ??
        form.querySelector<HTMLInputElement>('input[name="intent"]');
      firstInvalid?.focus();
      return;
    }

    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submit) {
      submit.disabled = true;
      submit.textContent = "Sending…";
    }
    setStatus("Sending your enquiry…", "sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      const result: unknown = await response.json().catch(() => null);
      const success =
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "success" in result &&
        (result as { success?: unknown }).success === true;

      if (!success) throw new Error("Provider rejected the submission");

      form.reset();
      setStatus(
        "Thank you. Your enquiry has been sent. We reply to fit enquiries within two working days.",
        "success"
      );
      form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute("aria-invalid"));
    } catch {
      setStatus(
        "The form could not be sent. Please use the WhatsApp or phone link on this page and we will pick it up from there.",
        "error"
      );
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = "Send enquiry";
      }
    }
  });

  form.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    if (target.id === "name") setError("name", "name-error", false);
    if (target.id === "email") setError("email", "email-error", false);
    if (target.id === "message") setError("message", "message-error", false);
  });

  form.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.name === "intent") {
      const intentError = document.getElementById("intent-error");
      if (intentError) intentError.hidden = true;
      target.closest("fieldset")?.removeAttribute("aria-invalid");
    }
    if (target.name === "consent") {
      const consentError = document.getElementById("consent-error");
      if (consentError) consentError.hidden = target.checked;
      target.removeAttribute("aria-invalid");
    }
  });
}
