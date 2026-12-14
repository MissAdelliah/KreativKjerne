import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      ".wrangler/**",
      "coverage/**",
    ],
  },

  js.configs.recommended,

  {
    files: ["src/**/*.js"],
    languageOptions: {
      globals: globals.browser,
    },
  },

  {
    files: ["functions/**/*.js", "server/**/*.js"],
    languageOptions: {
      globals: globals.serviceworker,
    },
  },

  {
    files: ["*.config.js", "tests/**/*.js"],
    languageOptions: {
      globals: globals.node,
    },
  },
];
