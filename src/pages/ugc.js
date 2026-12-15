import { profiles } from "../data/profiles.js";
import { portfolios } from "../data/portfolio.js";
import { renderProfileSwitch } from "../components/ugc/profile-switch.js";
import { renderProfile } from "../components/ugc/profile.js";
import { renderBrandCarousel, initBrandCarousel } from "../components/ugc/brand-carousel.js";
import { initScrollReveal } from "../components/effects/scroll-reveal.js";
import {
  renderVideoPortfolio,
  renderImagePortfolio,
  initPortfolioVideos,
} from "../components/ugc/portfolio.js";

import { renderContactForm } from "../components/forms/contact-form.js";
import { icon } from "../components/ui/icons.js";

export function initUGC() {
  const root = document.querySelector("[data-ugc-profile]");

  if (!root) return;

  const profileId = root.dataset.ugcProfile;

  const profile = profiles[profileId];
  const portfolio = portfolios[profileId];

  if (!profile || !portfolio) return;

  root.innerHTML = `
    <div class="container ugc-introduction">

      ${renderProfileSwitch(profileId)}
      ${renderProfile(profile)}

    </div>

    ${renderBrandCarousel(profile.customersTitle)}

    <div class="container ugc-portfolios">

      ${renderVideoPortfolio(profile, portfolio.videos)}
  ${renderImagePortfolio(profile, portfolio.images.slice(0, 12))}

      <section
        class="ugc-contact-section"
        id="ugc-contact"
        aria-label="Kontakt"
      >
        <div data-ugc-contact-form></div>
      </section>

    </div>

    <a
      class="ugc-back-top"
      href="#top"
      aria-label="Til toppen av nettsiden"
      hidden
    >
      ${icon("arrowUpward")}
    </a>
  `;

  renderContactForm(root.querySelector("[data-ugc-contact-form]"), {
    type: profile.formType,
  });

  initBrandCarousel(root);
  initPortfolioVideos(root);
  initScrollReveal(root);
  const backTop = root.querySelector(".ugc-back-top");

  function updateBackTop() {
    backTop.hidden = window.scrollY < 400;
  }

  window.addEventListener("scroll", updateBackTop, {
    passive: true,
  });

  updateBackTop();
}
