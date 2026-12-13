import { describe, expect, it } from "vitest";

import { analyzeSpread, getCardCategory } from "../analyzeSpread";

function createCard(id, isReversed = false) {
  return {
    id,
    isReversed,
  };
}

describe("getCardCategory", () => {
  it.each([
    ["ar00", "major"],
    ["waac", "wands"],
    ["cu02", "cups"],
    ["swqu", "swords"],
    ["peki", "pentacles"],
    ["invalid", "unknown"],
  ])("classifies %s as %s", (id, category) => {
    expect(getCardCategory(createCard(id))).toBe(category);
  });
});

describe("analyzeSpread", () => {
  it("counts Major and Minor Arcana cards", () => {
    const result = analyzeSpread([
      createCard("ar00"),
      createCard("ar17"),
      createCard("cu02"),
    ]);

    expect(result.majorCount).toBe(2);
    expect(result.minorCount).toBe(1);
  });

  it("counts upright and reversed cards", () => {
    const result = analyzeSpread([
      createCard("ar00", true),
      createCard("ar17"),
      createCard("cu02", true),
    ]);

    expect(result.uprightCount).toBe(1);
    expect(result.reversedCount).toBe(2);
  });

  it("counts cards belonging to each suit", () => {
    const result = analyzeSpread([
      createCard("cu02"),
      createCard("cu03"),
      createCard("swac"),
    ]);

    expect(result.suits.cups).toBe(2);
    expect(result.suits.swords).toBe(1);
    expect(result.suits.wands).toBe(0);
    expect(result.suits.pentacles).toBe(0);
  });

  it("identifies a dominant suit", () => {
    const result = analyzeSpread([
      createCard("cu02"),
      createCard("cu03"),
      createCard("ar00"),
    ]);

    expect(result.dominantSuit).toBe("cups");
    expect(result.theme.theme).toBe("Emotional growth");
  });

  it("prioritizes Major Arcana themes", () => {
    const result = analyzeSpread([
      createCard("ar00"),
      createCard("ar17"),
      createCard("cu02"),
    ]);

    expect(result.theme.theme).toBe("Personal transformation");
  });

  it("uses a balanced theme for mixed spreads", () => {
    const result = analyzeSpread([
      createCard("cu02"),
      createCard("swac"),
      createCard("peki"),
    ]);

    expect(result.dominantSuit).toBeNull();
    expect(result.theme.theme).toBe("Balance and exploration");
  });

  it("tracks unknown categories separately", () => {
    const result = analyzeSpread([
      createCard("invalid"),
      createCard("ar00"),
      createCard("cu02"),
    ]);

    expect(result.unknownCount).toBe(1);
    expect(result.minorCount).toBe(1);
  });
});
