import "@fontsource-variable/rethink-sans";

import { renderHeader } from "./components/layout/header.js";
import { renderFooter } from "./components/layout/footer.js";
import { renderContactForm } from "./components/forms/contact-form.js";

import { initHome } from "./pages/home.js";

const page = document.body.dataset.page;

/* Shared layout */

renderHeader(document.getElementById("header"), page);

renderFooter(document.getElementById("footer"));

/* Shared contact forms */

document.querySelectorAll("[data-contact-form]").forEach((element) => {
  renderContactForm(element, {
    type: element.dataset.contactForm,
  });
});

/* Page-specific functionality */

if (page === "home") {
  initHome();
}
