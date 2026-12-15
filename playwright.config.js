import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.spec.js",

  fullyParallel: true,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: "html",

  use: {
    baseURL: "http://localhost:4173",

    trace: "retain-on-failure",

    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 7"],
      },
    },
  ],

  webServer: {
    command: "npm run preview -- --host localhost --port 4173 --strictPort",

    url: "http://localhost:4173",

    reuseExistingServer: false,

    timeout: 30_000,
  },
});
