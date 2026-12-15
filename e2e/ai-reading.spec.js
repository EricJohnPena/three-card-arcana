import { test, expect } from "@playwright/test";

import {
  openApplication,
  drawCards,
  mockAIAPI,
  mockAIReading,
} from "./fixtures.js";

test.beforeEach(async ({ page }) => {
  await openApplication(page);
  await drawCards(page);
});

function generateButton(page) {
  return page
    .getByRole("region", { name: "Beyond the Cards" })
    .getByRole("button", {
      name: "Generate personalized reading",
      exact: true,
    });
}

test("generates a personalized reading", async ({ page }) => {
  await mockAIAPI(page);

  await generateButton(page).click();

  await expect(
    page.getByText(mockAIReading.title, {
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByText(mockAIReading.guidance, {
      exact: true,
    }),
  ).toBeVisible();
});

test("does not automatically generate AI readings", async ({ page }) => {
  let requestCount = 0;

  await page.route("**/api/generate-reading", async (route) => {
    requestCount++;

    await route.fulfill({
      status: 200,
      json: {
        success: true,
        data: mockAIReading,
      },
    });
  });

  await page
    .getByRole("navigation", {
      name: "Reading navigation",
    })
    .getByRole("link", {
      name: /personalized ai reading/i,
    })
    .click();

  await expect(generateButton(page)).toBeEnabled();

  expect(requestCount).toBe(0);
});

test("handles rate-limited requests", async ({ page }) => {
  await page.route("**/api/generate-reading", async (route) => {
    await route.fulfill({
      status: 429,

      headers: {
        "Retry-After": "60",
      },

      json: {
        success: false,
        error: {
          code: "IP_MINUTE_LIMIT",
          message: "Too many requests.",
        },
      },
    });
  });

  await generateButton(page).click();

  await expect(page.getByRole("timer")).toBeVisible();

  await expect(
    page.locator("#ai-reading").getByRole("button", {
      name: /try again in/i,
    }),
  ).toBeDisabled();

  await expect(page.locator("#traditional-reading")).toBeVisible();
});

test("retains traditional readings when AI fails", async ({ page }) => {
  await page.route("**/api/generate-reading", async (route) => {
    await route.fulfill({
      status: 503,

      json: {
        success: false,
        error: {
          code: "RATE_LIMIT_UNAVAILABLE",
          message: "AI temporarily unavailable.",
        },
      },
    });
  });

  await generateButton(page).click();

  await expect(page.locator("#ai-reading")).toContainText(
    /temporarily unavailable/i,
  );

  await expect(page.locator("#traditional-reading")).toBeVisible();
});
