import { faqGroups } from "../data/faq.js";
import { escapeHtml } from "../utils/dom.js";

function renderChevron() {
  return `
    <svg
      class="faq-chevron"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  `;
}

function renderAnswer(answer) {
  return answer
    .split("\n\n")
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderQuestion(item, isOpen = false) {
  return `
    <details
      class="faq-item"
      ${isOpen ? "open" : ""}
    >
      <summary class="faq-question">
        <span>${escapeHtml(item.question)}</span>
        ${renderChevron()}
      </summary>

      <div class="faq-answer">
        ${renderAnswer(item.answer)}
      </div>
    </details>
  `;
}

function renderGroup(group) {
  return `
    <section
      class="faq-group faq-group--${escapeHtml(group.id)}"
      aria-labelledby="faq-${escapeHtml(group.id)}-title"
    >
      <h2
        class="faq-group-title"
        id="faq-${escapeHtml(group.id)}-title"
      >
        ${escapeHtml(group.title)}
      </h2>

      <div class="faq-list">
        ${group.questions
          .map((item, index) => renderQuestion(item, group.id === "ugc" && index === 0))
          .join("")}
      </div>
    </section>
  `;
}

export function initFAQ() {
  const root = document.querySelector("[data-faq]");

  if (!root) return;

  root.innerHTML = faqGroups.map(renderGroup).join("");
}
