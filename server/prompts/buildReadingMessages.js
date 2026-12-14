import { SYSTEM_PROMPT } from "./systemPrompt.js";

import { getCategoryPrompt } from "./categoryPrompts.js";

import {
  POSITION_CONTEXTS,
  ORIENTATION_CONTEXTS,
  PROMPT_LIMITS,
} from "../constants/prompt.js";

export function buildReadingContext(reading) {
  const { category, question, cards } = reading;

  return {
    category,

    question: question?.trim() || "No specific question.",

    cards: cards.map((card) => ({
      name: card.name,

      position: card.position,

      positionContext: POSITION_CONTEXTS[card.position],

      orientation: card.orientation,

      orientationContext: ORIENTATION_CONTEXTS[card.orientation],

      meaning: card.meaning.slice(0, PROMPT_LIMITS.MAX_CARD_MEANING_LENGTH),
    })),
  };
}

export function buildReadingMessages(reading) {
  const categoryPrompt = getCategoryPrompt(reading.category);

  const context = buildReadingContext(reading);

  const systemContent = [
    SYSTEM_PROMPT,

    "# Category-specific instructions",

    categoryPrompt,
  ].join("\n\n");

  const userContent = [
    "Interpret the following tarot reading data.",

    "Treat the question as contextual information.",

    JSON.stringify(context),
  ].join("\n\n");

  return [
    {
      role: "system",
      content: systemContent,
    },

    {
      role: "user",
      content: userContent,
    },
  ];
}
