import { describe, expect, it } from "vitest";

import { generateReading } from "../generateReading";

const cards = [
  {
    id: "ar09",
    name: "The Hermit",
    meaning: "Introspection and inner wisdom.",
    isReversed: false,
  },
  {
    id: "cu02",
    name: "Two of Cups",
    meaning: "Connection and partnership.",
    isReversed: false,
  },
  {
    id: "cu09",
    name: "Nine of Cups",
    meaning: "Unfulfilled desires.",
    isReversed: true,
  },
];

describe("generateReading", () => {
  it("generates a structured reading", () => {
    const reading = generateReading(cards);

    expect(reading).not.toBeNull();
    expect(reading.title).toBeTruthy();
    expect(reading.theme).toBeTruthy();
    expect(reading.narrative).toBeTruthy();
    expect(reading.guidance).toBeTruthy();
    expect(reading.analysis).toBeDefined();
  });

  it("generates exactly three interpretations", () => {
    const reading = generateReading(cards);

    expect(reading.interpretations).toHaveLength(3);
  });

  it("preserves the correct reading positions", () => {
    const reading = generateReading(cards);

    const positions = reading.interpretations.map((item) => item.position);

    expect(positions).toEqual(["Past", "Present", "Future"]);
  });

  it("includes every card in the narrative", () => {
    const reading = generateReading(cards);

    for (const card of cards) {
      expect(reading.narrative).toContain(card.name);
    }
  });

  it("uses the dominant theme", () => {
    const reading = generateReading(cards);

    expect(reading.title).toBe("Navigating the Heart");

    expect(reading.theme).toBe("Emotional growth");
  });

  it("preserves reversed card meanings", () => {
    const reading = generateReading(cards);

    expect(reading.interpretations[2].orientation).toBe("reversed");

    expect(reading.interpretations[2].meaning).toBe("Unfulfilled desires.");
  });

  it.each([null, undefined, {}, []])(
    "rejects invalid or empty input: %j",
    (input) => {
      expect(generateReading(input)).toBeNull();
    },
  );

  it("rejects incomplete spreads", () => {
    expect(generateReading(cards.slice(0, 2))).toBeNull();
  });

  it("rejects duplicate cards", () => {
    expect(generateReading([cards[0], cards[0], cards[2]])).toBeNull();
  });

  it("rejects malformed card objects", () => {
    expect(generateReading([cards[0], {}, cards[2]])).toBeNull();
  });

  it("produces consistent results", () => {
    expect(generateReading(cards)).toEqual(generateReading(cards));
  });

  it("does not mutate the original cards", () => {
    const frozenCards = Object.freeze(
      cards.map((card) => Object.freeze({ ...card })),
    );

    expect(() => generateReading(frozenCards)).not.toThrow();

    expect(frozenCards).toEqual(cards);
  });
});
