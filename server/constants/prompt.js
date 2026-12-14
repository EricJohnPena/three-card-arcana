export const PROMPT_VERSION = "2.0.0";

export const PROMPT_LIMITS = Object.freeze({
  MIN_RESPONSE_WORDS: 120,
  MAX_RESPONSE_WORDS: 180,
  MAX_CARD_MEANING_LENGTH: 1200,
});

export const POSITION_CONTEXTS = Object.freeze({
  Past: "Explore previous experiences, influences, " + "patterns, and lessons.",

  Present:
    "Explore current circumstances, choices, " +
    "challenges, and opportunities.",

  Future:
    "Explore possible directions and symbolic " +
    "themes without predicting actual events.",
});

export const ORIENTATION_CONTEXTS = Object.freeze({
  upright: "Interpret the card through its upright meaning.",

  reversed:
    "Interpret the card through its reversed meaning. " +
    "Do not automatically treat reversal as negative.",
});

export const AI_READING_LIMITS = Object.freeze({
  title: Object.freeze({
    min: 3,
    max: 100,
  }),

  summary: Object.freeze({
    min: 100,
    max: 2500,
  }),

  guidance: Object.freeze({
    min: 20,
    max: 800,
  }),

  reflectionQuestion: Object.freeze({
    min: 10,
    max: 300,
  }),
});
