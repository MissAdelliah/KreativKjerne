import { navigation, pageLabels } from "../../data/navigation.js";
import { icon } from "../ui/icons.js";
import { initMobileMenu } from "./mobile-menu.js";

function renderNavigation(page, mobile = false) {
  const currentPath = window.location.pathname.replace(/\/+$/, "");

  return navigation
    .map(({ label, href }) => {
      const navigationPath = href.replace(/\/+$/, "");

      const isActive =
        navigationPath === currentPath ||
        (navigationPath === "/ugc" && ["duo", "madeleine", "daniel"].includes(page));

      return `
        <li>
          <a href="${href}" ${isActive ? 'aria-current="page"' : ""}>
            ${mobile && label === "Q&A" ? "QA" : label}
          </a>
        </li>
      `;
    })
    .join("");
}

export function renderHeader(element, page) {
  if (!element) return;

  element.classList.add("site-header");

  element.innerHTML = `
    <div class="container header-inner">

      <a class="header-logo" href="/" aria-label="Kreativ Kjerne – hjem">
        <img
          src="/assets/logos/logo-mark.webp"
          alt=""
          width="47"
          height="57"
        >
      </a>

      <span class="header-page">
        ${pageLabels[page] ?? ""}
      </span>

      <nav class="desktop-nav" aria-label="Hovedmeny">
        <ul>
          ${renderNavigation(page)}
        </ul>
      </nav>

      <a class="btn btn-outline header-contact" href="/kontakt/">
        Kontakt oss
        ${icon("arrowForward")}
      </a>

      <button
        class="menu-toggle"
        type="button"
        aria-controls="mobile-menu"
        aria-expanded="false"
        aria-label="Åpne meny"
      >
        <span class="menu-lines" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

    </div>

    <nav
      class="mobile-menu container"
      id="mobile-menu"
      aria-label="Mobilmeny"
      inert
    >
      <div class="mobile-menu-inner">
        <ul>
          ${renderNavigation(page, true)}
        </ul>
      </div>
    </nav>
  `;

  initMobileMenu(element);
}
