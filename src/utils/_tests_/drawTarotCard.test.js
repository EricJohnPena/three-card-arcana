import { describe, expect, it } from "vitest";

import { drawTarotCards } from "../drawTarotCards";
import { getCardOrientation } from "../getCardOrientation";

function createTestDeck() {
  return Array.from({ length: 78 }, (_, index) => ({
    id: `card-${index}`,
    name: `Card ${index}`,
    uprightMeaning: `Upright meaning ${index}`,
    reversedMeaning: `Reversed meaning ${index}`,
    meaning: `Upright meaning ${index}`,
  }));
}

describe("getCardOrientation", () => {
  it("returns reversed below the probability threshold", () => {
    expect(getCardOrientation(0.5, () => 0.2)).toBe("reversed");
  });

  it("returns upright at the threshold", () => {
    expect(getCardOrientation(0.5, () => 0.5)).toBe("upright");
  });

  it("returns upright above the threshold", () => {
    expect(getCardOrientation(0.5, () => 0.8)).toBe("upright");
  });

  it("rejects invalid probabilities", () => {
    expect(() => getCardOrientation(-0.1)).toThrow();
    expect(() => getCardOrientation(1.1)).toThrow();
    expect(() => getCardOrientation(NaN)).toThrow();
  });
});

describe("drawTarotCards", () => {
  it("draws exactly three cards", () => {
    const reading = drawTarotCards(createTestDeck());

    expect(reading).toHaveLength(3);
  });

  it("does not draw duplicate cards", () => {
    const reading = drawTarotCards(createTestDeck());

    const ids = reading.map((card) => card.id);

    expect(new Set(ids).size).toBe(3);
  });

  it("assigns positions in the correct order", () => {
    const reading = drawTarotCards(createTestDeck());

    expect(reading.map((card) => card.position)).toEqual([
      "Past",
      "Present",
      "Future",
    ]);
  });

  it("assigns a valid orientation to every card", () => {
    const reading = drawTarotCards(createTestDeck());

    reading.forEach((card) => {
      expect(["upright", "reversed"]).toContain(card.orientation);

      expect(card.isReversed).toBe(card.orientation === "reversed");
    });
  });

  it("supports upright-only readings", () => {
    const reading = drawTarotCards(createTestDeck(), {
      reversedProbability: 0,
    });

    reading.forEach((card) => {
      expect(card.orientation).toBe("upright");
      expect(card.isReversed).toBe(false);
      expect(card.meaning).toBe(card.uprightMeaning);
    });
  });

  it("supports reversed-only readings", () => {
    const reading = drawTarotCards(createTestDeck(), {
      reversedProbability: 1,
    });

    reading.forEach((card) => {
      expect(card.orientation).toBe("reversed");
      expect(card.isReversed).toBe(true);
      expect(card.meaning).toBe(card.reversedMeaning);
    });
  });

  it("does not mutate the original deck", () => {
    const deck = createTestDeck();
    const original = structuredClone(deck);

    drawTarotCards(deck);

    expect(deck).toEqual(original);
  });

  it("returns new card objects", () => {
    const deck = createTestDeck();
    const reading = drawTarotCards(deck);

    reading.forEach((card) => {
      const original = deck.find((item) => item.id === card.id);

      expect(card).not.toBe(original);
    });
  });

  it("rejects an insufficient deck", () => {
    expect(() => drawTarotCards([])).toThrow();
  });

  it("rejects duplicate card identifiers", () => {
    const deck = createTestDeck();

    deck.push({ ...deck[0] });

    expect(() => drawTarotCards(deck)).toThrow();
  });

  it("rejects invalid deck types", () => {
    expect(() => drawTarotCards(null)).toThrow(TypeError);
  });

  it("draws only upright cards when reversals are disabled", () => {
    const deck = createTestDeck();

    const result = drawTarotCards(deck, {
      allowReversed: false,
      reversedProbability: 1,
    });

    expect(result).toHaveLength(3);

    result.forEach((card) => {
      expect(card.orientation).toBe("upright");
      expect(card.isReversed).toBe(false);
      expect(card.meaning).toBe(card.uprightMeaning);
    });
  });
});
