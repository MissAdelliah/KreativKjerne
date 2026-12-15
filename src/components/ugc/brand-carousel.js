import { brands } from "../../data/brands.js";
import { escapeHtml } from "../../utils/dom.js";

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
              ${
                brand.image
                  ? `
                    <img
                      src="${escapeHtml(brand.image)}"
                      alt="${escapeHtml(brand.name)}"
                      loading="lazy"
                      decoding="async"
                    >
                  `
                  : `
                    <span class="brand-placeholder">
                      ${escapeHtml(brand.name)}
                    </span>
                  `
              }
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

export function renderBrandCarousel(title) {
  return `
    <section
      class="ugc-brands brand-strip"
      aria-labelledby="ugc-brands-title"
    >
      <h2 id="ugc-brands-title">
        ${escapeHtml(title)}
      </h2>

      <div class="brand-viewport">
        <div class="brand-track" data-brand-track></div>
      </div>
    </section>
  `;
}

export function initBrandCarousel(root = document) {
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
