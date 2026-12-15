import { describe, it, expect } from "vitest";

import { createAIReadingRequest } from "./createAIReadingRequest";

const cards = [
  {
    id: "ar00",
    name: "The Fool",
    position: "Past",
    orientation: "upright",
    isReversed: false,
    uprightMeaning: "New beginnings.",
    reversedMeaning: "Recklessness.",
  },
  {
    id: "ar16",
    name: "The Tower",
    position: "Present",
    orientation: "reversed",
    isReversed: true,
    uprightMeaning: "Sudden change.",
    reversedMeaning: "Resistance to change.",
  },
  {
    id: "ar17",
    name: "The Star",
    position: "Future",
    orientation: "upright",
    isReversed: false,
    uprightMeaning: "Hope and renewal.",
    reversedMeaning: "Discouragement.",
  },
];

describe("createAIReadingRequest", () => {
  it("creates a valid request", () => {
    const result = createAIReadingRequest(cards);

    expect(result.category).toBe("general");
    expect(result.question).toBe("");
    expect(result.cards).toHaveLength(3);
  });

  it("supports a custom category and question", () => {
    const result = createAIReadingRequest(cards, {
      category: "career",
      question: "  What should I reflect on?  ",
    });

    expect(result.category).toBe("career");

    expect(result.question).toBe("What should I reflect on?");
  });

  it("uses upright meanings correctly", () => {
    const result = createAIReadingRequest(cards);

    expect(result.cards[0].meaning).toBe("New beginnings.");
  });

  it("uses reversed meanings correctly", () => {
    const result = createAIReadingRequest(cards);

    expect(result.cards[1].orientation).toBe("reversed");

    expect(result.cards[1].meaning).toBe("Resistance to change.");
  });

  it("excludes unnecessary card properties", () => {
    const result = createAIReadingRequest(cards);

    expect(result.cards[0]).not.toHaveProperty("isReversed");

    expect(result.cards[0]).not.toHaveProperty("uprightMeaning");
  });

  it("rejects an incomplete spread", () => {
    expect(() => createAIReadingRequest(cards.slice(0, 2))).toThrow();
  });

  it("rejects duplicate cards", () => {
    expect(() =>
      createAIReadingRequest([
        cards[0],
        {
          ...cards[0],
          position: "Present",
        },
        cards[2],
      ]),
    ).toThrow();
  });

  it("rejects invalid categories", () => {
    expect(() =>
      createAIReadingRequest(cards, {
        category: "invalid",
      }),
    ).toThrow();
  });

  it("rejects oversized questions", () => {
    expect(() =>
      createAIReadingRequest(cards, {
        question: "a".repeat(301),
      }),
    ).toThrow();
  });

  it("rejects non-string questions", () => {
    expect(() =>
      createAIReadingRequest(cards, {
        question: 123,
      }),
    ).toThrow();
  });

  it("rejects inconsistent orientations", () => {
    const invalidCards = [
      {
        ...cards[0],
        orientation: "reversed",
      },
      ...cards.slice(1),
    ];

    expect(() => createAIReadingRequest(invalidCards)).toThrow();
  });

  it("does not mutate the original cards", () => {
    const original = structuredClone(cards);

    createAIReadingRequest(cards);

    expect(cards).toEqual(original);
  });
});
