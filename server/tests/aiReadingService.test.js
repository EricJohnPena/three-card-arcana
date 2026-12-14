// @vitest-environment node

import { describe, it, expect, vi } from "vitest";

import {
  buildReadingMessages,
  generateAIReading,
} from "../services/aiReadingService.js";

const reading = {
  category: "general",
  question: "What should I reflect on?",

  cards: [
    {
      id: "ar00",
      name: "The Fool",
      position: "Past",
      orientation: "upright",
      meaning: "New beginnings.",
    },
    {
      id: "ar16",
      name: "The Tower",
      position: "Present",
      orientation: "reversed",
      meaning: "Resistance to change.",
    },
    {
      id: "ar17",
      name: "The Star",
      position: "Future",
      orientation: "upright",
      meaning: "Hope and renewal.",
    },
  ],
};

describe("buildReadingMessages", () => {
  it("creates system and user messages", () => {
    const messages = buildReadingMessages(reading);

    expect(messages).toHaveLength(2);
    expect(messages[0].role).toBe("system");
    expect(messages[1].role).toBe("user");
  });

  it("includes all three tarot cards", () => {
    const messages = buildReadingMessages(reading);
    const content = messages[1].content;

    expect(content).toContain("The Fool");
    expect(content).toContain("The Tower");
    expect(content).toContain("The Star");
  });

  it("includes card orientations and positions", () => {
    const messages = buildReadingMessages(reading);
    const content = messages[1].content;

    expect(content).toContain("reversed");
    expect(content).toContain("Past");
    expect(content).toContain("Present");
    expect(content).toContain("Future");
  });

  it("includes the reading category and question", () => {
    const messages = buildReadingMessages(reading);

    expect(messages[1].content).toContain("general");

    expect(messages[1].content).toContain("What should I reflect on?");
  });

  it("handles an empty optional question", () => {
    const messages = buildReadingMessages({
      ...reading,
      question: "",
    });

    expect(messages[1].content).toContain("No specific question.");
  });
});

describe("generateAIReading", () => {
  it("returns an AI-generated summary", async () => {
    const completion = vi.fn().mockResolvedValue({
      content: "Your spread represents renewal.",
      model: "openai/gpt-oss-20b",
      usage: {
        total_tokens: 150,
      },
    });

    const result = await generateAIReading(reading, { completion });

    expect(result.source).toBe("ai");

    expect(result.summary).toBe("Your spread represents renewal.");
  });

  it("preserves the reading response contract", async () => {
    const completion = vi.fn().mockResolvedValue({
      content: "Example interpretation.",
      model: "test-model",
      usage: null,
    });

    const result = await generateAIReading(reading, { completion });

    expect(result).toEqual(
      expect.objectContaining({
        title: expect.any(String),
        summary: expect.any(String),
        guidance: expect.any(String),
        reflectionQuestion: expect.any(String),
        category: "general",
        source: "ai",
      }),
    );
  });

  it("propagates AI provider errors", async () => {
    const completion = vi
      .fn()
      .mockRejectedValue(new Error("Provider unavailable"));

    await expect(generateAIReading(reading, { completion })).rejects.toThrow(
      "Provider unavailable",
    );
  });
});
