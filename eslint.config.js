import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // Ignore generated files
  globalIgnores(["dist", "coverage", ".vercel"]),

  // Shared JavaScript configuration
  {
    files: ["**/*.{js,jsx,mjs}"],

    extends: [js.configs.recommended],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },

  // React frontend configuration
  {
    files: ["src/**/*.{js,jsx}"],

    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],

    languageOptions: {
      globals: globals.browser,

      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },

  // Node.js backend and configuration files
  {
    files: [
      "api/**/*.{js,mjs}",
      "server/**/*.{js,mjs}",
      "scripts/**/*.{js,mjs}",
      "*.config.{js,mjs}",
    ],

    languageOptions: {
      globals: globals.node,
    },
  },

  // Test utility exception
  {
    files: ["src/test/renderWithProviders.jsx"],

    rules: {
      "react-refresh/only-export-components": "off",
    },
  },

  // Playwright E2E tests
  {
    files: ["e2e/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
]);
