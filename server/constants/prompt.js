export const PROMPT_VERSION = "1.0.0";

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
