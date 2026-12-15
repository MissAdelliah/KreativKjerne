import { initProfileTransition } from "./components/ugc/profile-transition.js";
import "@fontsource-variable/rethink-sans";
import { initUGC } from "./pages/ugc.js";
import { renderHeader } from "./components/layout/header.js";
import { renderFooter } from "./components/layout/footer.js";
import { renderContactForm } from "./components/forms/contact-form.js";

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

async function initPage() {
  switch (page) {
    case "home": {
      const { initHome } = await import("./pages/home.js");
      initHome();
      break;
    }

    case "duo":
    case "madeleine":
    case "daniel": {
      initUGC();
      initProfileTransition();
      break;
    }

    case "contact": {
      const { initContact } = await import("./pages/contact.js");
      initContact();
      break;
    }

    case "faq": {
      const { initFAQ } = await import("./pages/faq.js");
      initFAQ();
      break;
    }

    default:
      break;
  }
}

initPage();
