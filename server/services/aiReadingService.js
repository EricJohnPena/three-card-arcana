import { generateAICompletion } from "./groqService.js";

import { buildReadingMessages } from "../prompts/buildReadingMessages.js";

import { resolveTrustedCards } from "./trustedDeckService.js";

import { parseAIReading } from "../utils/parseAIReading.js";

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

  const generatedReading = parseAIReading(result.content);

  return {
    title: generatedReading.title,

    summary: generatedReading.summary,

    guidance: generatedReading.guidance,

    reflectionQuestion: generatedReading.reflectionQuestion,

    category: reading.category,

    source: "ai",

    model: result.model,

    usage: result.usage,

    promptVersion: PROMPT_VERSION,
  };
}
