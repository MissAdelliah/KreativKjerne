import { brands } from "../../data/brands.js";
import { escapeHtml } from "../../utils/dom.js";

function renderBrand(brand) {
  if (brand.image) {
    return `
      <img
        src="${escapeHtml(brand.image)}"
        alt="${escapeHtml(brand.name)}"
        loading="lazy"
        decoding="async"
      >
    `;
  }

  return `
    <span class="brand-placeholder">
      ${escapeHtml(brand.name)}
    </span>
  `;
}

function renderBrandGroup(duplicate = false) {
  const repeatedBrands = [...brands, ...brands, ...brands, ...brands];

  return `
    <ul
      class="brand-list"
      ${duplicate ? 'aria-hidden="true"' : ""}
    >
      ${repeatedBrands
        .map(
          (brand, index) => `
            <li ${index >= brands.length ? 'aria-hidden="true"' : ""}>
              ${renderBrand(brand)}
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

export function renderBrandCarousel(title = "") {
  return `
    <section
      class="brand-strip"
      aria-label="${escapeHtml(title || "Samarbeidspartnere")}"
    >
      ${title ? `<h2 class="brand-heading">${escapeHtml(title)}</h2>` : ""}

      <div class="brand-viewport">
        <div class="brand-track" data-brand-track></div>
      </div>
    </section>
  `;
}

export function initBrandCarousel(root = document) {
  root.querySelectorAll("[data-brand-carousel]").forEach((element) => {
    element.innerHTML = renderBrandCarousel(element.dataset.brandCarousel);
  });

  root.querySelectorAll("[data-brand-track]").forEach((track) => {
    const strip = track.closest(".brand-strip");

    if (!strip || !brands.length) return;

    track.innerHTML = `
      ${renderBrandGroup()}
      ${renderBrandGroup(true)}
    `;

    strip.classList.add("is-ready");
  });
}
