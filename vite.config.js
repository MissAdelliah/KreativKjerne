import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  appType: "mpa",

  build: {
    outDir: "dist",
    emptyOutDir: true,

    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        duo: resolve(import.meta.dirname, "ugc/index.html"),
        madeleine: resolve(import.meta.dirname, "ugc/madeleine/index.html"),
        daniel: resolve(import.meta.dirname, "ugc/daniel/index.html"),
        print: resolve(import.meta.dirname, "3d-print/index.html"),
        contact: resolve(import.meta.dirname, "kontakt/index.html"),
        faq: resolve(import.meta.dirname, "qa/index.html"),
        privacy: resolve(import.meta.dirname, "personvern/index.html"),
        notFound: resolve(import.meta.dirname, "404.html"),
      },
    },
  },
});
