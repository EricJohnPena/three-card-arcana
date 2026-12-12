export const READING_POSITIONS = ["Past", "Present", "Future"];

export const CARDS_PER_READING = READING_POSITIONS.length;

export const APP_NAME = "Three-Card Arcana";

export const TAROT_API_URL =
  import.meta.env.VITE_TAROT_API_URL || "https://tarotapi.dev/api/v1";

export const TAROT_DECK_SIZE = 78;

export const API_TIMEOUT_MS = 20000;

export const READING_CARD_COUNT = 3;

export const CARD_ORIENTATIONS = Object.freeze({
  UPRIGHT: "upright",
  REVERSED: "reversed",
});

export const REVERSED_CARD_PROBABILITY = 0.5;

export const SPREAD_POSITIONS = Object.freeze(["Past", "Present", "Future"]);
