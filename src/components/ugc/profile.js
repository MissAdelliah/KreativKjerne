import { escapeHtml } from "../../utils/dom.js";
import { icon } from "../ui/icons.js";
import { renderCategoryCarousel } from "./category-carousel.js";

function renderSocialLinks(social) {
  const platforms = [
    {
      key: "tiktok",
      name: "TikTok",
      baseUrl: "https://www.tiktok.com/@",
    },
    {
      key: "instagram",
      name: "Instagram",
      baseUrl: "https://www.instagram.com/",
    },
  ];

  return platforms
    .map(({ key, name, baseUrl }) => {
      const handle = social[key];

      if (!handle) return "";

      return `
        <a
          href="${baseUrl}${encodeURIComponent(handle)}"
          aria-label="${name}: ${escapeHtml(handle)}"
        >
          ${icon(key)}
          <span>@${escapeHtml(handle)}</span>
        </a>
      `;
    })
    .join("");
}

function renderProfileImage(profile) {
  if (profile.image) {
    return `
      <img
        src="${escapeHtml(profile.image)}"
        alt="${escapeHtml(profile.imageAlt)}"
        decoding="async"
      >
    `;
  }

  return `
    <div class="ugc-profile-placeholder">
      ${icon("image")}
      <span>Profilbilde</span>
    </div>
  `;
}

export function renderProfile(profile) {
  return `
    <section
      class="ugc-profile"
      aria-labelledby="profile-title"
    >

      <div class="ugc-profile-content">

        <h1 id="profile-title">
          ${escapeHtml(profile.title)}
        </h1>

        <div class="ugc-profile-description">
          ${profile.description.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        </div>

        ${renderCategoryCarousel(profile.categories)}

        <div class="ugc-social">
          ${renderSocialLinks(profile.social)}
        </div>

      </div>

      <div class="ugc-profile-media">

        <div class="ugc-profile-image">
          ${renderProfileImage(profile)}
        </div>

        <a
          class="btn btn-outline ugc-contact-button"
          href="#ugc-contact"
        >
          ${escapeHtml(profile.contactLabel)}
          ${icon("arrowForward")}
        </a>

      </div>

    </section>
  `;
}
