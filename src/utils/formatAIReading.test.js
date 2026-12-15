import { describe, it, expect } from "vitest";

import { formatAIReading } from "./formatAIReading";

const reading = {
  title: "A Path Toward Renewal",
  summary: "A connected interpretation.",
  guidance: "Reflect on your choices.",
  reflectionQuestion: "What matters to you?",
  category: "career",
  source: "ai",
};

const cards = [
  {
    name: "The Fool",
    position: "Past",
    isReversed: false,
  },
  {
    name: "The Tower",
    position: "Present",
    isReversed: true,
  },
  {
    name: "The Star",
    position: "Future",
    isReversed: false,
  },
];

describe("formatAIReading", () => {
  it("returns an empty string without a reading", () => {
    expect(formatAIReading(null)).toBe("");
  });

  it("includes all generated reading fields", () => {
    const result = formatAIReading(reading);

    expect(result).toContain(reading.title);
    expect(result).toContain(reading.summary);
    expect(result).toContain(reading.guidance);

    expect(result).toContain(reading.reflectionQuestion);
  });

  it("includes the category label", () => {
    expect(formatAIReading(reading)).toContain("Focus: Career");
  });

  it("includes card positions and orientations", () => {
    const result = formatAIReading(reading, cards);

    expect(result).toContain("Past: The Fool (Upright)");

    expect(result).toContain("Present: The Tower (Reversed)");

    expect(result).toContain("Future: The Star (Upright)");
  });

  it("identifies mock readings correctly", () => {
    const result = formatAIReading({
      ...reading,
      source: "mock",
    });

    expect(result).toContain("Demo interpretation");

    expect(result).not.toContain("AI-generated interpretation");
  });

  it("includes the disclaimer", () => {
    expect(formatAIReading(reading)).toContain(
      "For entertainment and personal reflection.",
    );
  });

  it("does not explicitly include the original question", () => {
    const result = formatAIReading({
      ...reading,
      question: "Private question",
    });

    expect(result).not.toContain("Private question");
  });
});
