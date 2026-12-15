import { siteConfig } from "../data/site-config.js";
import { escapeHtml } from "../utils/dom.js";

const contactIcons = {
  person: `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.75"
      stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">
      <circle cx="12" cy="8" r="3" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2Z" />
    </svg>
  `,

  email: `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.75"
      stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  `,

  phone: `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.75"
      stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">
      <path d="M4 3h4l2 5-3 2a15 15 0 0 0 7 7l2-3 5 2v4
        a1 1 0 0 1-1 1C10 21 3 14 3 4a1 1 0 0 1 1-1Z" />
    </svg>
  `,
};

const contactPeople = [
  {
    id: "madeleine",
    firstName: "Madeleine",
    name: "Madeleine Flaten Snortheim",
    image: "/assets/images/profiles/madde.jpg",
    email: siteConfig.madeleineEmail,
    phone: siteConfig.madeleinePhone,
  },
  {
    id: "daniel",
    firstName: "Daniel",
    name: "Daniel Snortheim",
    image: "/assets/images/profiles/daniel.jpg",
    email: siteConfig.danielEmail,
    phone: siteConfig.danielPhone,
  },
];

function renderEmail(email) {
  if (!email) {
    return `<span>Ikke oppgitt</span>`;
  }

  return `
    <a href="mailto:${escapeHtml(email)}">
      ${escapeHtml(email)}
    </a>
  `;
}

function renderPhone(phone) {
  if (!phone) {
    return `<span>Ikke oppgitt</span>`;
  }

  const phoneNumber = phone.replace(/[^\d+]/g, "");

  return `
    <a href="tel:${escapeHtml(phoneNumber)}">
      ${escapeHtml(phone)}
    </a>
  `;
}

function renderContactCard(person) {
  const activeClass = person.id === "madeleine" ? "is-active" : "";

  return `
    <article
      class="contact-person ${activeClass}"
      data-person-card="${escapeHtml(person.id)}"
    >
      <div class="contact-person-image">
        <img
          src="${escapeHtml(person.image)}"
          alt="${escapeHtml(person.name)}"
          decoding="async"
        >
      </div>

      <div class="contact-person-info">
        <h2>Kontakt ${escapeHtml(person.firstName)}</h2>

        <dl class="contact-person-details">

          <div class="contact-detail">
            <dt>
              ${contactIcons.person}
              <span>Navn :</span>
            </dt>

            <dd>${escapeHtml(person.name)}</dd>
          </div>

          <div class="contact-detail">
            <dt>
              ${contactIcons.email}
              <span>E-post :</span>
            </dt>

            <dd>${renderEmail(person.email)}</dd>
          </div>

          <div class="contact-detail">
            <dt>
              ${contactIcons.phone}
              <span>Telefon :</span>
            </dt>

            <dd>${renderPhone(person.phone)}</dd>
          </div>

        </dl>
      </div>
    </article>
  `;
}

function initContactSwitch(root) {
  const profileSwitch = root.querySelector(".contact-switch");

  if (!profileSwitch) return;

  const buttons = profileSwitch.querySelectorAll("[data-contact-person]");

  const cards = root.querySelectorAll("[data-person-card]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedPerson = button.dataset.contactPerson;

      profileSwitch.dataset.active = selectedPerson;

      buttons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item.dataset.contactPerson === selectedPerson));
      });

      cards.forEach((card) => {
        card.classList.toggle("is-active", card.dataset.personCard === selectedPerson);
      });
    });
  });
}

export function initContact() {
  const root = document.querySelector(".contact-page");

  if (!root) return;

  const profileList = root.querySelector("[data-contact-profiles]");

  if (!profileList) return;

  profileList.innerHTML = contactPeople.map(renderContactCard).join("");

  initContactSwitch(root);
}
