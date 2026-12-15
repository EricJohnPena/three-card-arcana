export const READING_CARD_COUNT = 3;

export const READING_POSITIONS = Object.freeze(["Past", "Present", "Future"]);

export const CARD_ORIENTATIONS = Object.freeze(["upright", "reversed"]);

export const READING_CATEGORIES = Object.freeze([
  "general",
  "love",
  "career",
  "finances",
  "personal-growth",
]);

export const READING_LIMITS = Object.freeze({
  QUESTION_LENGTH: 300,
  CARD_ID_LENGTH: 20,
  CARD_NAME_LENGTH: 100,
  CARD_MEANING_LENGTH: 2000,
  REQUEST_BYTES: 32768,
});
