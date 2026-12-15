import { icon } from "../components/ui/icons.js";
import { socialLinks } from "../components/layout/footer.js";
import { initBrandCarousel } from "../components/ugc/brand-carousel.js";

function initHomeIcons() {
  document.querySelectorAll("[data-placeholder-icon]").forEach((element) => {
    element.insertAdjacentHTML("afterbegin", icon("image"));
  });

  document.querySelectorAll("[data-arrow]").forEach((element) => {
    element.innerHTML = icon("arrowForward");
  });

  const backTop = document.querySelector(".back-top");

  if (backTop) {
    backTop.innerHTML = icon("arrowUpward");
  }
}

function initTeamSocials() {
  const socialContainer = document.querySelector(".team-social");

  if (!socialContainer) return;

  socialContainer.innerHTML = socialLinks({
    showHandle: true,
  });
}

export function initHome() {
  initHomeIcons();
  initBrandCarousel();
  initTeamSocials();
}
