import { describe, expect, it } from "vitest";

import { formatReading } from "../formatReading";

const reading = {
  title: "A Journey of Renewal",
  theme: "Personal growth",

  interpretations: [
    {
      position: "Past",
      cardName: "The Hermit",
      orientation: "Upright",
      interpretation: "Reflect on your experiences.",
    },
    {
      position: "Present",
      cardName: "The Magician",
      orientation: "Upright",
      interpretation: "Use your available resources.",
    },
    {
      position: "Future",
      cardName: "The Star",
      orientation: "Reversed",
      interpretation: "Consider rebuilding your hope.",
    },
  ],

  summary: "Reflection and renewal.",

  guidance: "Take one thoughtful step forward.",
};

describe("formatReading", () => {
  it("returns an empty string for a missing reading", () => {
    expect(formatReading(null)).toBe("");
  });

  it("includes the application name", () => {
    expect(formatReading(reading)).toContain("Three-Card Arcana");
  });

  it("includes the reading title", () => {
    expect(formatReading(reading)).toContain("A Journey of Renewal");
  });

  it("includes the reading theme", () => {
    expect(formatReading(reading)).toContain("Personal growth");
  });

  it("includes card names and positions", () => {
    const result = formatReading(reading);

    expect(result).toContain("Past: The Hermit");
    expect(result).toContain("Present: The Magician");
    expect(result).toContain("Future: The Star");
  });

  it("includes reversed orientations", () => {
    expect(formatReading(reading)).toContain("The Star (Reversed)");
  });

  it("includes interpretation text", () => {
    expect(formatReading(reading)).toContain("Reflect on your experiences.");
  });

  it("includes the reading summary", () => {
    expect(formatReading(reading)).toContain("Reflection and renewal.");
  });

  it("includes guidance", () => {
    expect(formatReading(reading)).toContain(
      "Take one thoughtful step forward.",
    );
  });

  it("includes the entertainment disclaimer", () => {
    expect(formatReading(reading)).toContain(
      "For entertainment and personal reflection only.",
    );
  });

  it("handles missing optional fields", () => {
    const result = formatReading({
      title: "Simple Reading",
      interpretations: [],
    });

    expect(result).toContain("Simple Reading");
    expect(result).not.toContain("undefined");
  });
});
