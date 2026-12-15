import { siteConfig } from "../../data/site-config.js";
import { escapeHtml } from "../../utils/dom.js";
import { icon } from "../ui/icons.js";

export function socialLinks({ showHandle = false } = {}) {
  const platforms = [
    ["tiktok", "TikTok"],
    ["instagram", "Instagram"],
  ];

  return platforms
    .map(([key, label]) => {
      if (!siteConfig[key]) return "";

      return `
        <a
          href="${escapeHtml(siteConfig[key])}"
          aria-label="Kreativ Kjerne på ${label}"
        >
          ${icon(key)}
          ${showHandle ? escapeHtml(siteConfig.socialHandle) : ""}
        </a>
      `;
    })
    .join("");
}

function contactItem(value, label, type) {
  const safeValue = escapeHtml(value);

  const prefix = type === "mail" ? "mailto:" : "tel:";

  const target = type === "mail" ? safeValue : escapeHtml(value.replace(/[^+\d]/g, ""));

  return `
    <li>
      ${icon(type)}

      <span>
        ${
          value
            ? `<a href="${prefix}${target}">${safeValue}</a>`
            : `${escapeHtml(label)} – avklares`
        }

        ${value && type === "call" ? ` – ${escapeHtml(label)}` : ""}
      </span>
    </li>
  `;
}

export function renderFooter(element) {
  if (!element) return;

  element.classList.add("site-footer");

  element.innerHTML = `
    <div class="container footer-grid">

      <div class="footer-brand">
        <a href="/" aria-label="Kreativ Kjerne – hjem">
          <img
            src="/assets/logos/logo-full.webp"
            alt="Kreativ Kjerne"
          >
        </a>

        <div class="footer-social-links footer-social-desktop">
          ${socialLinks()}
        </div>
      </div>

      <div class="footer-services">
        <h2>Tjenester</h2>

        <ul>
          <li>
            <a href="/ugc/madeleine/">UGC</a>
          </li>
          <li>
            <a href="/3d-print/">3D – Print</a>
          </li>
        </ul>
      </div>

      <nav
        class="footer-navigation"
        aria-label="Navigasjon i footer"
      >
        <h2>Navigasjon</h2>

        <ul>
          <li><a href="/#om-oss">Om oss</a></li>

          <li>
            <a href="/ugc/madeleine/">
              Portefølje Madeleine
            </a>
          </li>

          <li>
            <a href="/ugc/daniel/">
              Portefølje Daniel
            </a>
          </li>

          <li>
            <a href="/3d-print/">3D – Print</a>
          </li>

          <li>
            <a href="/qa/">Spørsmål</a>
          </li>

          <li>
            <a href="/personvern/">Personvern</a>
          </li>
        </ul>
      </nav>

      <div class="footer-social-mobile">
        <h2>SoMe</h2>

        <div class="footer-social-links">
          ${socialLinks()}
        </div>
      </div>

      <div class="footer-contact">
        <h2>Kontaktinformasjon</h2>

        <ul>
          ${contactItem(siteConfig.email, "Kontakt", "mail")}

          ${contactItem(siteConfig.madeleineEmail, "Madeleine", "mail")}

          ${contactItem(siteConfig.danielEmail, "Daniel", "mail")}

          ${contactItem(siteConfig.madeleinePhone, "Madeleine", "call")}

          ${contactItem(siteConfig.danielPhone, "Daniel", "call")}
        </ul>
      </div>

    </div>
  `;
}
