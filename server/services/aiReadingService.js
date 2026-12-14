import { generateAICompletion } from "./groqService.js";

import { buildReadingMessages } from "../prompts/buildReadingMessages.js";

import { resolveTrustedCards } from "./trustedDeckService.js";

import { PROMPT_VERSION } from "../constants/prompt.js";

export async function generateAIReading(
  reading,
  {
    completion = generateAICompletion,
    resolveCards = resolveTrustedCards,
  } = {},
) {
  const trustedCards = resolveCards(reading.cards);

  const trustedReading = {
    ...reading,
    cards: trustedCards,
  };

  const messages = buildReadingMessages(trustedReading);

  const result = await completion(messages);

  return {
    title: "Your AI Tarot Interpretation",

    summary: result.content,

    guidance:
      "Consider how these symbolic themes relate " +
      "to your experiences and choices. Focus on " +
      "what is within your control.",

    reflectionQuestion:
      "What insight from this reading would you " + "like to explore further?",

    category: reading.category,

    source: "ai",

    model: result.model,

    usage: result.usage,

    promptVersion: PROMPT_VERSION,
  };
}
