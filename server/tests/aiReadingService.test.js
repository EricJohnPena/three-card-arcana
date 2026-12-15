// @vitest-environment node

import { describe, it, expect, vi } from "vitest";

import { generateAIReading } from "../services/aiReadingService.js";

import { PROMPT_VERSION } from "../constants/prompt.js";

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

// Structured AI response fixture
const generatedReading = {
  title: "A Journey Toward Renewal",

  summary:
    "The Fool encourages openness to new experiences. " +
    "The Tower invites reflection on change, while " +
    "The Star symbolizes renewed hope and clarity.",

  guidance: "Consider a small change that supports your values.",

  reflectionQuestion: "What familiar pattern could you reconsider?",
};

// Mock service dependencies
function createDependencies() {
  return {
    completion: vi.fn().mockResolvedValue({
      content: JSON.stringify(generatedReading),

      model: "test-model",

      usage: {
        total_tokens: 150,
      },
    }),

    resolveCards: vi.fn().mockReturnValue(reading.cards),
  };
}

describe("generateAIReading", () => {
  it("returns all four AI-generated fields", async () => {
    const result = await generateAIReading(reading, createDependencies());

    expect(result.source).toBe("ai");

    expect(result.title).toBe(generatedReading.title);

    expect(result.summary).toBe(generatedReading.summary);

    expect(result.guidance).toBe(generatedReading.guidance);

    expect(result.reflectionQuestion).toBe(generatedReading.reflectionQuestion);
  });

  it("preserves the reading response contract", async () => {
    const result = await generateAIReading(reading, createDependencies());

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

  it("includes the prompt version", async () => {
    const result = await generateAIReading(reading, createDependencies());

    expect(result.promptVersion).toBe(PROMPT_VERSION);
  });

  it("resolves trusted cards before generating a reading", async () => {
    const dependencies = createDependencies();

    await generateAIReading(reading, dependencies);

    expect(dependencies.resolveCards).toHaveBeenCalledWith(reading.cards);

    expect(dependencies.completion).toHaveBeenCalledOnce();
  });

  it("uses trusted meanings in the AI messages", async () => {
    const dependencies = createDependencies();

    dependencies.resolveCards.mockReturnValue([
      {
        ...reading.cards[0],
        meaning: "TRUSTED_MEANING",
      },
      ...reading.cards.slice(1),
    ]);

    await generateAIReading(
      {
        ...reading,

        cards: [
          {
            ...reading.cards[0],
            meaning: "UNTRUSTED_MEANING",
          },
          ...reading.cards.slice(1),
        ],
      },
      dependencies,
    );

    const [messages] = dependencies.completion.mock.calls[0];

    expect(messages[1].content).toContain("TRUSTED_MEANING");

    expect(messages[1].content).not.toContain("UNTRUSTED_MEANING");
  });

  it("does not call AI when trusted card resolution fails", async () => {
    const dependencies = createDependencies();

    dependencies.resolveCards.mockImplementation(() => {
      throw new Error("Unknown tarot card.");
    });

    await expect(generateAIReading(reading, dependencies)).rejects.toThrow(
      "Unknown tarot card.",
    );

    expect(dependencies.completion).not.toHaveBeenCalled();
  });

  it("propagates AI provider errors", async () => {
    const dependencies = createDependencies();

    dependencies.completion.mockRejectedValue(
      new Error("Provider unavailable"),
    );

    await expect(generateAIReading(reading, dependencies)).rejects.toThrow(
      "Provider unavailable",
    );
  });

  it("preserves provider metadata", async () => {
    const result = await generateAIReading(reading, createDependencies());

    expect(result.model).toBe("test-model");

    expect(result.usage.total_tokens).toBe(150);
  });

  // Phase 20: Structured response failure tests

  it("rejects malformed AI-generated JSON", async () => {
    const dependencies = createDependencies();

    dependencies.completion.mockResolvedValue({
      content: '{"title":',
      model: "test-model",
      usage: null,
    });

    await expect(
      generateAIReading(reading, dependencies),
    ).rejects.toMatchObject({
      code: "AI_INVALID_JSON",
      status: 502,
    });
  });

  it("rejects AI responses with missing fields", async () => {
    const dependencies = createDependencies();

    dependencies.completion.mockResolvedValue({
      content: JSON.stringify({
        title: "Renewal",
      }),
      model: "test-model",
      usage: null,
    });

    await expect(
      generateAIReading(reading, dependencies),
    ).rejects.toMatchObject({
      code: "AI_INVALID_SCHEMA",
      status: 502,
    });
  });

  it("does not retry an invalid AI response automatically", async () => {
    const dependencies = createDependencies();

    dependencies.completion.mockResolvedValue({
      content: "Invalid JSON",
      model: "test-model",
      usage: null,
    });

    await expect(
      generateAIReading(reading, dependencies),
    ).rejects.toMatchObject({
      code: "AI_INVALID_JSON",
    });

    expect(dependencies.completion).toHaveBeenCalledOnce();
  });
});
