import { test, expect } from "@playwright/test";

import { openApplication, drawCards } from "./fixtures.js";

test("preserves the active reading after refresh", async ({ page }) => {
  await openApplication(page);
  await drawCards(page);

  await expect(page.locator("#traditional-reading")).toBeVisible();

  const originalReading = await page
    .locator("#traditional-reading")
    .innerText();

  await page.reload();

  await expect(page.locator("#traditional-reading")).toHaveText(
    originalReading,
    {
      useInnerText: true,
    },
  );
});

test("stores a reading in history", async ({ page }) => {
  await openApplication(page);
  await drawCards(page);

  await expect
    .poll(async () => {
      return page.evaluate(() => {
        const raw = localStorage.getItem("three-card-arcana");

        if (!raw) {
          return 0;
        }

        const stored = JSON.parse(raw);

        return stored.data?.history?.length ?? stored.history?.length ?? 0;
      });
    })
    .toBeGreaterThan(0);
});
