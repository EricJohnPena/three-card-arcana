// @vitest-environment node

import { describe, it, expect } from "vitest";

import {
  buildReadingMessages,
  buildReadingContext,
} from "../prompts/buildReadingMessages.js";

import {
  getCategoryPrompt,
  CATEGORY_PROMPTS,
} from "../prompts/categoryPrompts.js";

import { PROMPT_LIMITS } from "../constants/prompt.js";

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

describe("getCategoryPrompt", () => {
  it("returns general instructions", () => {
    expect(getCategoryPrompt("general")).toBe(CATEGORY_PROMPTS.general);
  });

  it("returns career-specific instructions", () => {
    expect(getCategoryPrompt("career")).toBe(CATEGORY_PROMPTS.career);
  });

  it("falls back to general for unknown categories", () => {
    expect(getCategoryPrompt("unknown")).toBe(CATEGORY_PROMPTS.general);
  });

  it("rejects inherited object properties", () => {
    expect(getCategoryPrompt("toString")).toBe(CATEGORY_PROMPTS.general);
  });
});

describe("buildReadingContext", () => {
  it("includes all three cards", () => {
    const context = buildReadingContext(reading);

    expect(context.cards).toHaveLength(3);
  });

  it("includes position-specific instructions", () => {
    const context = buildReadingContext(reading);

    expect(context.cards[0].positionContext).toContain("previous");

    expect(context.cards[2].positionContext).toContain("possible");
  });

  it("includes reversed orientation instructions", () => {
    const context = buildReadingContext(reading);

    expect(context.cards[1].orientation).toBe("reversed");

    expect(context.cards[1].orientationContext).toContain("reversed");
  });

  it("handles missing questions", () => {
    const context = buildReadingContext({
      ...reading,
      question: "",
    });

    expect(context.question).toBe("No specific question.");
  });

  it("trims surrounding question whitespace", () => {
    const context = buildReadingContext({
      ...reading,
      question: "  What matters to me?  ",
    });

    expect(context.question).toBe("What matters to me?");
  });

  it("limits the length of card meanings", () => {
    const context = buildReadingContext({
      ...reading,

      cards: [
        {
          ...reading.cards[0],
          meaning: "a".repeat(5000),
        },
        ...reading.cards.slice(1),
      ],
    });

    expect(context.cards[0].meaning.length).toBe(
      PROMPT_LIMITS.MAX_CARD_MEANING_LENGTH,
    );
  });
});

describe("buildReadingMessages", () => {
  it("creates system and user messages", () => {
    const messages = buildReadingMessages(reading);

    expect(messages).toHaveLength(2);
    expect(messages[0].role).toBe("system");
    expect(messages[1].role).toBe("user");
  });

  it("includes application identity", () => {
    const messages = buildReadingMessages(reading);

    expect(messages[0].content).toContain("Three-Card Arcana");
  });

  it("includes category-specific instructions", () => {
    const messages = buildReadingMessages({
      ...reading,
      category: "career",
    });

    expect(messages[0].content).toContain(CATEGORY_PROMPTS.career);
  });

  it("includes all card names in the user context", () => {
    const messages = buildReadingMessages(reading);

    expect(messages[1].content).toContain("The Fool");
    expect(messages[1].content).toContain("The Tower");
    expect(messages[1].content).toContain("The Star");
  });

  it("keeps user questions out of the system prompt", () => {
    const question = "UNTRUSTED_QUESTION_MARKER";

    const messages = buildReadingMessages({
      ...reading,
      question,
    });

    expect(messages[0].content).not.toContain(question);
    expect(messages[1].content).toContain(question);
  });

  it("preserves untrusted questions as contextual data", () => {
    const question = 'Example question with "quotes".';

    const messages = buildReadingMessages({
      ...reading,
      question,
    });

    const context = JSON.parse(messages[1].content.split("\n\n").at(-1));

    expect(context.question).toBe(question);
  });

  it("includes non-deterministic interpretation rules", () => {
    const messages = buildReadingMessages(reading);

    expect(messages[0].content).toContain(
      "Do not claim supernatural certainty.",
    );
  });

  it("requests a structured JSON response", () => {
    const messages = buildReadingMessages(reading);

    expect(messages[0].content).toContain(
      "Return exactly one valid JSON object",
    );
  });

  it("includes all required output fields", () => {
    const messages = buildReadingMessages(reading);

    const systemPrompt = messages[0].content;

    expect(systemPrompt).toContain('"title"');
    expect(systemPrompt).toContain('"summary"');
    expect(systemPrompt).toContain('"guidance"');

    expect(systemPrompt).toContain('"reflectionQuestion"');
  });
});
