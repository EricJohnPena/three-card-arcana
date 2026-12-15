// @vitest-environment node

import { describe, it, expect } from "vitest";

import {
  createDeckIndex,
  resolveTrustedCards,
} from "../services/trustedDeckService.js";

function createMockDeck() {
  return {
    cards: Array.from({ length: 78 }, (_, index) => ({
      name_short: `card${index}`,

      name: `Card ${index}`,

      meaning_up: `Upright meaning ${index}`,

      meaning_rev: `Reversed meaning ${index}`,
    })),
  };
}

const trustedDeck = new Map([
  [
    "ar00",
    {
      id: "ar00",
      name: "The Fool",
      uprightMeaning: "New beginnings.",
      reversedMeaning: "Recklessness.",
    },
  ],
]);

describe("createDeckIndex", () => {
  it("creates an index containing 78 cards", () => {
    const index = createDeckIndex(createMockDeck());

    expect(index).toBeInstanceOf(Map);
    expect(index.size).toBe(78);
  });

  it("normalizes trusted card properties", () => {
    const index = createDeckIndex(createMockDeck());

    expect(index.get("card0")).toEqual({
      id: "card0",
      name: "Card 0",
      uprightMeaning: "Upright meaning 0",
      reversedMeaning: "Reversed meaning 0",
    });
  });

  it("rejects incomplete decks", () => {
    expect(() => createDeckIndex({ cards: [] })).toThrow(
      "Invalid trusted tarot deck.",
    );
  });

  it("rejects duplicate card IDs", () => {
    const data = createMockDeck();

    data.cards[1].name_short = data.cards[0].name_short;

    expect(() => createDeckIndex(data)).toThrow(
      "Duplicate trusted tarot card.",
    );
  });

  it("rejects invalid card meanings", () => {
    const data = createMockDeck();

    data.cards[0].meaning_up = null;

    expect(() => createDeckIndex(data)).toThrow("Invalid trusted tarot card.");
  });
});

describe("resolveTrustedCards", () => {
  it("uses the trusted upright meaning", () => {
    const cards = resolveTrustedCards(
      [
        {
          id: "ar00",
          position: "Past",
          orientation: "upright",
        },
      ],
      trustedDeck,
    );

    expect(cards[0].meaning).toBe("New beginnings.");
  });

  it("uses the trusted reversed meaning", () => {
    const cards = resolveTrustedCards(
      [
        {
          id: "ar00",
          position: "Past",
          orientation: "reversed",
        },
      ],
      trustedDeck,
    );

    expect(cards[0].meaning).toBe("Recklessness.");
  });

  it("ignores client-supplied names and meanings", () => {
    const cards = resolveTrustedCards(
      [
        {
          id: "ar00",
          name: "Modified card name",
          meaning: "Untrusted client instructions.",
          position: "Past",
          orientation: "upright",
        },
      ],
      trustedDeck,
    );

    expect(cards[0].name).toBe("The Fool");
    expect(cards[0].meaning).toBe("New beginnings.");
  });

  it("preserves validated position and orientation", () => {
    const cards = resolveTrustedCards(
      [
        {
          id: "ar00",
          position: "Future",
          orientation: "reversed",
        },
      ],
      trustedDeck,
    );

    expect(cards[0].position).toBe("Future");
    expect(cards[0].orientation).toBe("reversed");
  });

  it("rejects unknown tarot card IDs", () => {
    expect(() =>
      resolveTrustedCards(
        [
          {
            id: "unknown",
            position: "Past",
            orientation: "upright",
          },
        ],
        trustedDeck,
      ),
    ).toThrow(
      expect.objectContaining({
        code: "UNKNOWN_TAROT_CARD",
        status: 400,
      }),
    );
  });
});
