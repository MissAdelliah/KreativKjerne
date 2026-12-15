const TRANSITION_DURATION = 350;

export function initProfileTransition() {
  let isNavigating = false;

  document.addEventListener("click", (event) => {
    const link = event.target.closest(".profile-switch-link");

    if (!link) return;

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    if (isNavigating) {
      event.preventDefault();
      return;
    }

    if (link.classList.contains("is-active")) {
      event.preventDefault();
      return;
    }

    const profileSwitch = link.closest(".profile-switch");

    if (!profileSwitch) return;

    event.preventDefault();

    isNavigating = true;

    profileSwitch.classList.add("is-sliding");

    profileSwitch.querySelectorAll(".profile-switch-link").forEach((item) => {
      item.classList.toggle("is-active", item === link);
    });

    window.setTimeout(() => {
      window.location.assign(link.href);
    }, TRANSITION_DURATION);
  });

  /* Restore the correct state when navigating back */

  window.addEventListener("pageshow", () => {
    isNavigating = false;

    document.querySelectorAll(".profile-switch").forEach((profileSwitch) => {
      profileSwitch.classList.remove("is-sliding");

      profileSwitch.querySelectorAll(".profile-switch-link").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("aria-current") === "page");
      });
    });
  });
}
