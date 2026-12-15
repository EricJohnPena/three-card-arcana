import { readFileSync } from "node:fs";

const deck = JSON.parse(
  readFileSync(
    new URL("../src/data/tarotDeck.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);

export const mockAIReading = {
  title: "A Journey Toward Renewal",

  summary:
    "Your spread invites you to reflect on previous experiences, recognize your present opportunities, and approach the future with curiosity and confidence.",

  guidance: "Consider one small action that supports your personal growth.",

  reflectionQuestion: "What familiar pattern are you ready to reconsider?",

  category: "general",

  source: "ai",
};

export async function mockTarotAPI(page) {
  await page.route("https://tarotapi.dev/api/v1/cards", async (route) => {
    await route.fulfill({
      status: 200,
      json: deck,
    });
  });
}

export async function mockAIAPI(page) {
  await page.route("**/api/generate-reading", async (route) => {
    await route.fulfill({
      status: 200,
      json: {
        success: true,
        data: mockAIReading,
      },
    });
  });
}

export async function openApplication(page) {
  await mockTarotAPI(page);
  await page.goto("/");
}

export async function drawCards(page) {
  await page
    .getByRole("button", {
      name: /draw your cards/i,
    })
    .click();
}
