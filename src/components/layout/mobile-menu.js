export function initMobileMenu(header) {
  const toggle = header.querySelector(".menu-toggle");
  const menu = header.querySelector(".mobile-menu");

  if (!toggle || !menu) return;

  const desktop = window.matchMedia("(min-width: 48rem)");

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open, restoreFocus = false) {
    toggle.setAttribute("aria-expanded", String(open));

    toggle.setAttribute("aria-label", open ? "Lukk meny" : "Åpne meny");

    menu.classList.toggle("is-open", open);
    menu.inert = !open;

    if (restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    if (isOpen() && !header.contains(event.target)) {
      setOpen(false);
    }
  });

  desktop.addEventListener("change", (event) => {
    if (event.matches) {
      setOpen(false);
    }
  });
}
