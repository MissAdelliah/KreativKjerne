import { escapeHtml } from "../../utils/dom.js";
import { icon } from "../ui/icons.js";

function renderVideoCard(video) {
  const category = escapeHtml(video.category);
  const brand = escapeHtml(video.brand);

  return `
    <article class="ugc-video-card">

      <h3>${category}</h3>

      <div class="ugc-phone">

        <div class="ugc-phone-screen">

          ${
            video.src
              ? `
                <video
                  src="${escapeHtml(video.src)}"
                  ${video.poster ? `poster="${escapeHtml(video.poster)}"` : ""}
                  aria-label="${category} – ${brand}"
                  preload="none"
                  playsinline
                  muted
                  loop
                  controls
                >
                  ${
                    video.captions
                      ? `
                        <track
                          kind="captions"
                          src="${escapeHtml(video.captions)}"
                          srclang="nb"
                          label="Norsk"
                        >
                      `
                      : ""
                  }

                  Nettleseren din støtter ikke video.
                </video>
              `
              : `
                <div class="ugc-video-placeholder">
                  ${icon("play")}
                  <span>Video kommer</span>
                </div>
              `
          }

        </div>

        <span class="phone-island" aria-hidden="true"></span>
        <span class="phone-volume" aria-hidden="true"></span>
        <span class="phone-power" aria-hidden="true"></span>

      </div>

      <p class="ugc-video-brand">${brand}</p>

    </article>
  `;
}

export function renderVideoPortfolio(profile, videos) {
  return `
    <section
      class="ugc-video-section"
      aria-labelledby="video-heading"
    >

      <div class="ugc-section-heading">

        <h2 id="video-heading">
          ${escapeHtml(profile.portfolioTitle)}
          <br>
          – Videoportefølje
        </h2>

        <div class="ugc-video-instructions">
          <p class="hover-instruction">
            Hold musepekeren over for å spille av video
          </p>

          <p>Utvalg av siste oppdrag</p>
        </div>

      </div>

      <div class="ugc-video-grid">
        ${videos.map(renderVideoCard).join("")}
      </div>

    </section>
  `;
}

export function renderImagePortfolio(profile, images) {
  return `
    <section
      class="ugc-image-section"
      aria-labelledby="image-heading"
    >

      <h2 id="image-heading">
        ${escapeHtml(profile.portfolioTitle)}
        <br>
        – Bildeportefølje
      </h2>

      <div class="ugc-image-gallery">

        ${images
          .map(
            (image, index) => `
              <figure class="ugc-gallery-item">

                ${
                  image.src
                    ? `
                      <img
                        src="${escapeHtml(image.src)}"
                        alt="${escapeHtml(image.alt)}"
                        loading="lazy"
                        decoding="async"
                      >
                    `
                    : `
                      <div class="ugc-gallery-placeholder">
                        ${icon("image")}
                        <span>Bilde ${index + 1}</span>
                      </div>
                    `
                }

              </figure>
            `,
          )
          .join("")}

      </div>

    </section>
  `;
}

export function initPortfolioVideos(element) {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  element.querySelectorAll(".ugc-phone video").forEach((video) => {
    let hoverStartedPlayback = false;

    video.addEventListener("pointerenter", (event) => {
      if (
        !canHover.matches ||
        reducedMotion.matches ||
        event.pointerType === "touch" ||
        !video.paused
      ) {
        return;
      }

      video.muted = true;
      hoverStartedPlayback = true;

      video.play().catch(() => {
        hoverStartedPlayback = false;
      });
    });

    video.addEventListener("pointerleave", () => {
      if (hoverStartedPlayback) {
        video.pause();
        hoverStartedPlayback = false;
      }
    });
  });
}
