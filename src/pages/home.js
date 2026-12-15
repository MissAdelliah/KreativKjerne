import { brands } from "../data/brands.js";
import { escapeHtml } from "../utils/dom.js";
import { icon } from "../components/ui/icons.js";
import { socialLinks } from "../components/layout/footer.js";

function renderBrand(brand, decorative = false) {
  const name = escapeHtml(brand.name);
  const image = escapeHtml(brand.image);

  return `
    <li ${decorative ? 'aria-hidden="true"' : ""}>
      ${
        image
          ? `
            <img
              src="${image}"
              alt="${decorative ? "" : name}"
              decoding="async"
            >
          `
          : `<span class="brand-placeholder">${name}</span>`
      }
    </li>
  `;
}

function renderBrandGroup(duplicate = false) {
  return `
    <ul
      class="brand-list"
      ${duplicate ? 'aria-hidden="true"' : ""}
    >
      ${brands.map((brand) => renderBrand(brand, duplicate)).join("")}

      ${brands.map((brand) => renderBrand(brand, true)).join("")}
    </ul>
  `;
}

function initBrandCarousel() {
  const strip = document.querySelector(".brand-strip");
  const track = strip?.querySelector("[data-brand-track]");
  const pauseButton = strip?.querySelector(".brand-pause");

  if (!strip || !track || !pauseButton || !brands.length) {
    return;
  }

  track.innerHTML = `
    ${renderBrandGroup()}
    ${renderBrandGroup(true)}
  `;

  strip.classList.add("is-ready");
  pauseButton.hidden = false;

  pauseButton.addEventListener("click", () => {
    const paused = strip.classList.toggle("is-paused");

    pauseButton.setAttribute("aria-pressed", String(paused));
  });
}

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
