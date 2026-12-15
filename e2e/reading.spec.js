import { test, expect } from "@playwright/test";

import { openApplication, drawCards } from "./fixtures.js";

test.beforeEach(async ({ page }) => {
  await openApplication(page);
});

test("displays the initial deck", async ({ page }) => {
  await expect(
    page.getByText("Your deck awaits", {
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByRole("navigation", {
      name: "Reading navigation",
    }),
  ).toHaveCount(0);
});

test("draws cards and displays a reading", async ({ page }) => {
  await drawCards(page);

  await expect(
    page.getByRole("navigation", {
      name: "Reading navigation",
    }),
  ).toBeVisible();

  await expect(page.locator("#traditional-reading")).toBeVisible();

  await expect(page.locator("#ai-reading")).toBeVisible();
});

test("navigates to the traditional reading", async ({ page }) => {
  await drawCards(page);

  await page
    .getByRole("navigation", {
      name: "Reading navigation",
    })
    .getByRole("link", {
      name: /traditional reading/i,
    })
    .click();

  await expect(page).toHaveURL(/#traditional-reading$/);

  await expect(page.locator("#traditional-reading")).toBeInViewport();
});

test("navigates to the AI reading", async ({ page }) => {
  await drawCards(page);

  await page
    .getByRole("navigation", {
      name: "Reading navigation",
    })
    .getByRole("link", {
      name: /personalized ai reading/i,
    })
    .click();

  await expect(page).toHaveURL(/#ai-reading$/);

  await expect(page.locator("#ai-reading")).toBeInViewport();
});

test("resets the current reading", async ({ page }) => {
  await drawCards(page);

  await page
    .getByRole("button", {
      name: /reset reading/i,
    })
    .click();

  await expect(
    page.getByText("Your deck awaits", {
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.locator("#traditional-reading")).toHaveCount(0);
});

test("does not have horizontal overflow", async ({ page }) => {
  await drawCards(page);

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));

  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});
