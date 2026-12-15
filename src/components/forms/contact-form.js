import { initValidation } from "./validation.js";
import { initSubmission } from "./submit.js";
import { initTurnstile } from "./turnstile.js";

const formTitles = {
  general: "Kontakt KreativKjerne AS",
  madeleine: "Kontakt Madeleine",
  daniel: "Kontakt Daniel",
};

let formCount = 0;

export function renderContactForm(element, { type = "general" } = {}) {
  if (!element) return;

  if (!Object.hasOwn(formTitles, type)) {
    throw new Error("Invalid contact form type.");
  }

  const id = `contact-${++formCount}`;

  element.innerHTML = `
    <div class="contact-form-wrapper">

      <h2 id="${id}-title" class="contact-form-title">
        ${formTitles[type]}
      </h2>

      <form
        class="contact-form"
        aria-labelledby="${id}-title"
        method="post"
        action="/api/contact"
      >

        <input type="hidden" name="formType" value="${type}">

        <div class="form-field">
          <label for="${id}-name">Navn*</label>
          <input
            id="${id}-name"
            name="name"
            type="text"
            placeholder="John Doe"
            autocomplete="name"
            minlength="2"
            maxlength="100"
            required
          >
        </div>

        <div class="form-field">
          <label for="${id}-company">
            Bedrift / merkevare*
          </label>

          <input
            id="${id}-company"
            name="company"
            type="text"
            placeholder="Merkevarens navn"
            autocomplete="organization"
            maxlength="150"
            required
          >
        </div>

        <div class="form-field">
          <label for="${id}-email">E-post*</label>

          <input
            id="${id}-email"
            name="email"
            type="email"
            placeholder="navn@mail.no"
            autocomplete="email"
            maxlength="254"
            required
          >
        </div>

        <div class="form-field">
          <label for="${id}-phone">Telefon</label>

          <input
            id="${id}-phone"
            name="phone"
            type="tel"
            placeholder="+47 000 00 000"
            autocomplete="tel"
            maxlength="30"
          >
        </div>

        ${
          type === "general"
            ? `
              <fieldset class="form-services">
                <legend>Gjelder*</legend>

                <div class="form-options">

                  <label class="form-option">
                    <input
                      type="radio"
                      name="service"
                      value="ugc"
                      checked
                      required
                    >
                    <span>UGC</span>
                  </label>

                  <label class="form-option">
                    <input
                      type="radio"
                      name="service"
                      value="3d-print"
                    >
                    <span>3D – Print</span>
                  </label>

                </div>
              </fieldset>
            `
            : '<input type="hidden" name="service" value="ugc">'
        }

        <div class="form-field">
          <label for="${id}-message">Din melding*</label>

          <textarea
            id="${id}-message"
            name="message"
            placeholder="Hei, vi ønsker et samarbeid..."
            minlength="10"
            maxlength="5000"
            rows="5"
            required
          ></textarea>
        </div>

        <div class="form-honeypot" aria-hidden="true">
          <label for="${id}-website">Website</label>
          <input
            id="${id}-website"
            name="website"
            type="text"
            tabindex="-1"
            autocomplete="off"
          >
        </div>

        <div class="form-turnstile" hidden></div>

        <button
          type="submit"
          class="btn btn-primary form-submit"
        >
          Send brief
        </button>

        <p
          class="form-status"
          role="status"
          aria-live="polite"
        ></p>

        <p class="form-note">
          Vi svarer innen tre virkedager.
          Ingen spam, noensinne.
        </p>

        <a class="form-privacy" href="/personvern/">
          Personvern
        </a>

      </form>
    </div>
  `;

  const form = element.querySelector(".contact-form");

  initValidation(form);

  const verification = initTurnstile(form);

  initSubmission(form, verification);
}
