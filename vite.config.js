import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";
import { configDefaults } from "vitest/config";

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),

    ...(mode === "analyze"
      ? [
          visualizer({
            filename: "reports/bundle.html",
            template: "treemap",
            gzipSize: true,
            brotliSize: true,
          }),
        ]
      : []),
  ],

  test: {
    environment: "jsdom",

    setupFiles: ["./src/test/setup.js"],

    clearMocks: true,
    restoreMocks: true,
    unstubGlobals: true,

    // Exclude Playwright tests from Vitest
    exclude: [...configDefaults.exclude, "e2e/**"],

    coverage: {
      provider: "v8",

      reporter: ["text", "html", "lcov"],

      include: ["src/**/*.{js,jsx}", "server/**/*.js"],

      exclude: [
        "src/**/*.{test,spec}.{js,jsx}",
        "src/**/__tests__/**",
        "src/test/**",
        "src/main.jsx",
        "server/**/*.{test,spec}.js",
        "server/tests/**",
        "e2e/**",
      ],
    },
  },
}));
