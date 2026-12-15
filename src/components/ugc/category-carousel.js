import { escapeHtml } from "../../utils/dom.js";

function renderCategoryGroup(categories, duplicate = false) {
  const repeatedCategories = [...categories, ...categories, ...categories];

  return `
    <ul
      class="category-group"
      ${duplicate ? 'aria-hidden="true"' : ""}
    >
      ${repeatedCategories
        .map(
          (category, index) => `
            <li
              ${index >= categories.length ? 'aria-hidden="true"' : ""}
            >
              ${escapeHtml(category)}
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

function renderCategoryRow(categories, direction) {
  if (!categories.length) return "";

  return `
    <div class="category-viewport">
      <div class="category-track category-track--${direction}">
        ${renderCategoryGroup(categories)}
        ${renderCategoryGroup(categories, true)}
      </div>
    </div>
  `;
}

export function renderCategoryCarousel(categories) {
  if (!categories.length) return "";

  const midpoint = Math.ceil(categories.length / 2);

  const firstRow = categories.slice(0, midpoint);
  const secondRow = categories.slice(midpoint);

  return `
    <div
      class="category-carousel"
      role="group"
      aria-label="Innholdskategorier"
    >
      ${renderCategoryRow(firstRow, "left")}
      ${renderCategoryRow(secondRow, "right")}

      <button
        type="button"
        class="category-animation-toggle"
        aria-pressed="false"
      >
        Pause animasjon
      </button>
    </div>
  `;
}

export function initCategoryCarousel(element) {
  const carousels = element.querySelectorAll(".category-carousel");

  carousels.forEach((carousel) => {
    const button = carousel.querySelector(".category-animation-toggle");

    if (!button) return;

    button.addEventListener("click", () => {
      const paused = carousel.classList.toggle("is-paused");

      button.setAttribute("aria-pressed", String(paused));
    });
  });
}
