export function initScrollReveal(root = document) {
  const elements = root.querySelectorAll(".ugc-video-card, .ugc-gallery-item");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        );

      visibleEntries.forEach((entry, index) => {
        entry.target.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 180}ms`);

        entry.target.classList.add("is-revealed");

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -48px 0px",
    },
  );

  elements.forEach((element) => {
    element.classList.add("portfolio-reveal");
    observer.observe(element);
  });
}
