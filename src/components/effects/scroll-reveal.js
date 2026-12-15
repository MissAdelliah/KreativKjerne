export function initScrollReveal(root = document) {
  const elements = root.querySelectorAll(".ugc-video-card, .ugc-gallery-item");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);

      visibleEntries.forEach((entry, index) => {
        entry.target.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 80}ms`);

        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -20px 0px",
    },
  );

  elements.forEach((element) => {
    element.classList.add("portfolio-reveal");
    observer.observe(element);
  });
}
