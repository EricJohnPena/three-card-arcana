import { describe, expect, it } from "vitest";

import { shuffleDeck } from "../shuffle";

describe("shuffleDeck", () => {
  const deck = ["A", "B", "C", "D", "E"];

  it("returns the same number of elements", () => {
    const result = shuffleDeck(deck);

    expect(result).toHaveLength(deck.length);
  });

  it("preserves every original element", () => {
    const result = shuffleDeck(deck);

    expect([...result].sort()).toEqual([...deck].sort());
  });

  it("does not mutate the original array", () => {
    const original = [...deck];

    shuffleDeck(deck);

    expect(deck).toEqual(original);
  });

  it("returns a new array", () => {
    const result = shuffleDeck(deck);

    expect(result).not.toBe(deck);
  });

  it("supports an empty array", () => {
    expect(shuffleDeck([])).toEqual([]);
  });

  it("supports a single-element array", () => {
    expect(shuffleDeck(["A"])).toEqual(["A"]);
  });

  it("supports a deterministic random function", () => {
    const result = shuffleDeck(["A", "B", "C"], () => 0);

    expect(result).toEqual(["B", "C", "A"]);
  });
});
