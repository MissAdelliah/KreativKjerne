import arrowForward from "@material-symbols/svg-400/outlined/arrow_forward.svg?raw";
import arrowUpward from "@material-symbols/svg-400/outlined/arrow_upward.svg?raw";
import mail from "@material-symbols/svg-400/outlined/mail.svg?raw";
import call from "@material-symbols/svg-400/outlined/call.svg?raw";
import image from "@material-symbols/svg-400/outlined/image.svg?raw";
import play from "@material-symbols/svg-400/outlined/play_arrow.svg?raw";

const instagram = `
  <svg viewBox="0 0 24 24">
    <rect x="3" y="3" width="18" height="18"
          rx="5" fill="none" stroke="currentColor"
          stroke-width="1.8"/>
    <circle cx="12" cy="12" r="4"
            fill="none" stroke="currentColor"
            stroke-width="1.8"/>
    <circle cx="17.5" cy="6.5" r="1.2"/>
  </svg>
`;

const tiktok = `
  <svg viewBox="0 0 24 24">
    <path d="M14 3h3c.3 2 1.6 3.5 4 4v3a8 8 0 0 1-4-1.5v6.6a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V3Z"/>
  </svg>
`;

const icons = {
  arrowForward,
  arrowUpward,
  mail,
  call,
  image,
  play,
  instagram,
  tiktok,
};

export function icon(name) {
  return `
    <span class="icon" aria-hidden="true">
      ${icons[name] ?? ""}
    </span>
  `;
}
