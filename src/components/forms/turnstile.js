let scriptPromise;

function loadTurnstile() {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");

      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

      script.async = true;

      script.onload = () => {
        if (!window.turnstile) {
          reject(new Error("Turnstile is unavailable."));
          return;
        }

        window.turnstile.ready(() => {
          resolve(window.turnstile);
        });
      };

      script.onerror = () => {
        script.remove();
        scriptPromise = undefined;
        reject(new Error("Could not load Turnstile."));
      };

      document.head.appendChild(script);
    });
  }

  return scriptPromise;
}

export function initTurnstile(form) {
  const container = form.querySelector(".form-turnstile");
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  let widgetId = null;
  let token = "";

  if (siteKey && container) {
    container.hidden = false;

    loadTurnstile()
      .then((turnstile) => {
        widgetId = turnstile.render(container, {
          sitekey: siteKey,
          theme: "light",
          size: "flexible",

          callback(response) {
            token = response;
          },

          "expired-callback"() {
            token = "";
          },

          "error-callback"() {
            token = "";

            const status = form.querySelector(".form-status");
            status.textContent = "Sikkerhetskontrollen kunne ikke gjennomføres.";
            status.className = "form-status is-error";
          },
        });
      })
      .catch(() => {
        const status = form.querySelector(".form-status");

        status.textContent = "Sikkerhetskontrollen er midlertidig utilgjengelig.";
        status.className = "form-status is-error";
      });
  }

  return {
    configured: Boolean(siteKey),

    getToken() {
      return token;
    },

    reset() {
      token = "";

      if (widgetId !== null && window.turnstile) {
        window.turnstile.reset(widgetId);
      }
    },
  };
}
