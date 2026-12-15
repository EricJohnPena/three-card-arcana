export const AI_READING_ENDPOINT = "/api/generate-reading";

export const AI_REQUEST_TIMEOUT_MS = 45000;

export const MAX_AI_QUESTION_LENGTH = 300;

export const DEFAULT_AI_CATEGORY = "general";

export const AI_READING_CATEGORIES = Object.freeze([
  {
    value: "general",
    label: "General",
  },
  {
    value: "love",
    label: "Love",
  },
  {
    value: "career",
    label: "Career",
  },
  {
    value: "finances",
    label: "Finances",
  },
  {
    value: "personal_growth",
    label: "Personal Growth",
  },
]);

export const AI_READING_STATUS = Object.freeze({
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
});

export const AI_READING_SOURCES = Object.freeze({
  AI: "ai",
  MOCK: "mock",
});
