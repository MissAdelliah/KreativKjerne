const profileLinks = [
  {
    id: "duo",
    label: "Om oss",
    href: "/ugc/",
  },
  {
    id: "madeleine",
    label: "Om Madeleine",
    href: "/ugc/madeleine/",
  },
  {
    id: "daniel",
    label: "Om Daniel",
    href: "/ugc/daniel/",
  },
];

export function renderProfileSwitch(activeProfile) {
  return `
    <nav class="profile-switch" aria-label="Velg UGC-portefølje">
      ${profileLinks
        .map(({ id, label, href }) => {
          const isActive = activeProfile === id;

          return `
            <a
              href="${href}"
              class="profile-switch-link ${isActive ? "is-active" : ""}"
              ${isActive ? 'aria-current="page"' : ""}
            >
              ${label}
            </a>
          `;
        })
        .join("")}
    </nav>
  `;
}
