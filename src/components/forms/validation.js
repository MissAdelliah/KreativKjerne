export function initValidation(form) {
  const fields = form.querySelectorAll("input:not([type='hidden']), textarea");

  fields.forEach((field) => {
    if (field.name === "website") return;

    field.addEventListener("input", () => {
      field.setCustomValidity("");
      field.removeAttribute("aria-invalid");
    });

    field.addEventListener("invalid", () => {
      field.setAttribute("aria-invalid", "true");

      if (field.validity.valueMissing) {
        field.setCustomValidity("Dette feltet må fylles ut.");
      } else if (field.validity.typeMismatch) {
        field.setCustomValidity("Vennligst oppgi en gyldig e-postadresse.");
      } else if (field.validity.tooShort) {
        field.setCustomValidity(`Skriv minst ${field.minLength} tegn.`);
      }
    });
  });
}

export function validateForm(form) {
  const name = form.elements.namedItem("name");
  const company = form.elements.namedItem("company");
  const message = form.elements.namedItem("message");

  if (name.value.trim().length < 2) {
    name.setCustomValidity("Skriv inn navnet ditt.");
  }

  if (!company.value.trim()) {
    company.setCustomValidity("Skriv inn bedrift eller merkevare.");
  }

  if (message.value.trim().length < 10) {
    message.setCustomValidity("Meldingen må inneholde minst 10 tegn.");
  }

  return form.reportValidity();
}
