import { validateForm } from "./validation.js";

export function initSubmission(form, verification) {
  const button = form.querySelector(".form-submit");
  const status = form.querySelector(".form-status");

  let isSubmitting = false;

  function showStatus(message, type = "") {
    status.textContent = message;
    status.className = `form-status ${type}`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting || !validateForm(form)) return;

    if (!verification.configured) {
      showStatus("Kontaktskjemaet er foreløpig ikke aktivert.", "is-info");

      return;
    }

    const token = verification.getToken();

    if (!token) {
      showStatus("Vennligst fullfør sikkerhetskontrollen.", "is-error");

      return;
    }

    const formData = Object.fromEntries(new FormData(form));

    delete formData["cf-turnstile-response"];

    const payload = {
      ...formData,
      turnstileToken: token,
    };

    isSubmitting = true;
    button.disabled = true;
    button.textContent = "Sender...";
    form.setAttribute("aria-busy", "true");

    showStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        showStatus(
          result?.message || "Meldingen kunne ikke sendes. Prøv igjen senere.",
          "is-error",
        );

        return;
      }

      form.reset();

      showStatus("Takk for henvendelsen! Vi tar kontakt med deg.", "is-success");
    } catch {
      showStatus("Vi kunne ikke bekrefte innsendingen. Prøv igjen senere.", "is-error");
    } finally {
      isSubmitting = false;
      button.disabled = false;
      button.textContent = "Send brief";

      form.removeAttribute("aria-busy");

      verification.reset();
    }
  });
}
