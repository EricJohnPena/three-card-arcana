import {
  AI_READING_CATEGORIES,
  DEFAULT_AI_CATEGORY,
  MAX_AI_QUESTION_LENGTH,
} from "../constants/ai";

import { READING_CARD_COUNT, SPREAD_POSITIONS } from "../constants/tarot";

import { AIReadingError } from "../errors/AIReadingError";

function invalidRequest(message) {
  return new AIReadingError(message, {
    code: "VALIDATION_ERROR",
    status: 400,
  });
}

export function createAIReadingRequest(
  cards,
  { category = DEFAULT_AI_CATEGORY, question = "" } = {},
) {
  if (!Array.isArray(cards) || cards.length !== READING_CARD_COUNT) {
    throw invalidRequest("Draw three tarot cards before generating a reading.");
  }

  const validCategory = AI_READING_CATEGORIES.some(
    (item) => item.value === category,
  );

  if (!validCategory) {
    throw invalidRequest("Select a valid reading category.");
  }

  if (typeof question !== "string") {
    throw invalidRequest("The question must be text.");
  }

  const normalizedQuestion = question.trim();

  if (normalizedQuestion.length > MAX_AI_QUESTION_LENGTH) {
    throw invalidRequest("Your question must not exceed 300 characters.");
  }

  const requestCards = cards.map((card, index) => {
    if (
      !card ||
      typeof card.id !== "string" ||
      !card.id.trim() ||
      typeof card.name !== "string" ||
      !card.name.trim() ||
      typeof card.isReversed !== "boolean" ||
      card.position !== SPREAD_POSITIONS[index]
    ) {
      throw invalidRequest("The tarot spread contains invalid cards.");
    }

    const orientation = card.isReversed ? "reversed" : "upright";

    if (card.orientation !== undefined && card.orientation !== orientation) {
      throw invalidRequest("The card orientation is inconsistent.");
    }

    const meaning = card.isReversed
      ? (card.reversedMeaning ?? card.meaning)
      : (card.uprightMeaning ?? card.meaning);

    if (typeof meaning !== "string" || !meaning.trim()) {
      throw invalidRequest("A tarot card meaning is missing.");
    }

    return {
      id: card.id,
      name: card.name,
      position: card.position,
      orientation,
      meaning,
    };
  });

  const uniqueIds = new Set(requestCards.map((card) => card.id));

  if (uniqueIds.size !== READING_CARD_COUNT) {
    throw invalidRequest("The tarot spread contains duplicate cards.");
  }

  return {
    category,
    question: normalizedQuestion,
    cards: requestCards,
  };
}
