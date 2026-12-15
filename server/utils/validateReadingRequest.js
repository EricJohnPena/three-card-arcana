import {
  READING_CARD_COUNT,
  READING_POSITIONS,
  CARD_ORIENTATIONS,
  READING_CATEGORIES,
  READING_LIMITS,
} from "../constants/reading.js";

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isValidString(value, maxLength) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= maxLength
  );
}

function invalid(message) {
  return {
    valid: false,
    error: message,
  };
}

export function validateReadingRequest(body) {
  if (!isObject(body)) {
    return invalid("Request body must be an object.");
  }

  const { category, question = "", cards } = body;

  // Validate reading category.
  if (!READING_CATEGORIES.includes(category)) {
    return invalid("Invalid reading category.");
  }

  // Validate optional question.
  if (
    typeof question !== "string" ||
    question.length > READING_LIMITS.QUESTION_LENGTH
  ) {
    return invalid("Question must not exceed 300 characters.");
  }

  // Validate the number of cards.
  if (!Array.isArray(cards) || cards.length !== READING_CARD_COUNT) {
    return invalid("Exactly three cards are required.");
  }

  const cardIds = new Set();
  const normalizedCards = [];

  for (let index = 0; index < cards.length; index++) {
    const card = cards[index];

    if (!isObject(card)) {
      return invalid(`Card ${index + 1} is invalid.`);
    }

    if (
      !isValidString(card.id, READING_LIMITS.CARD_ID_LENGTH) ||
      !/^[a-z0-9]+$/.test(card.id)
    ) {
      return invalid(`Card ${index + 1} has an invalid ID.`);
    }

    if (cardIds.has(card.id)) {
      return invalid("Duplicate cards are not allowed.");
    }

    if (!isValidString(card.name, READING_LIMITS.CARD_NAME_LENGTH)) {
      return invalid(`Card ${index + 1} has an invalid name.`);
    }

    if (card.position !== READING_POSITIONS[index]) {
      return invalid(`Card ${index + 1} has an invalid position.`);
    }

    if (!CARD_ORIENTATIONS.includes(card.orientation)) {
      return invalid(`Card ${index + 1} has an invalid orientation.`);
    }

    if (!isValidString(card.meaning, READING_LIMITS.CARD_MEANING_LENGTH)) {
      return invalid(`Card ${index + 1} has an invalid meaning.`);
    }

    cardIds.add(card.id);

    normalizedCards.push({
      id: card.id,
      name: card.name.trim(),
      position: card.position,
      orientation: card.orientation,
      meaning: card.meaning.trim(),
    });
  }

  return {
    valid: true,

    data: {
      category,
      question: question.trim(),
      cards: normalizedCards,
    },
  };
}
