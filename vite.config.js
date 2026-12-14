import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";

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

    coverage: {
      provider: "v8",

      reporter: ["text", "html", "lcov"],

      include: [
        "src/**/*.{js,jsx}",
        "src/**/*.{test,spec}.{js,jsx}",
        "server/**/*.{test,spec}.js",
      ],

      exclude: [
        "src/**/*.test.{js,jsx}",
        "src/**/__tests__/**",
        "src/test/**",
        "src/main.jsx",
      ],
    },
  },
}));
