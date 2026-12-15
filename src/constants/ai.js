export const AI_READING_ENDPOINT = "/api/generate-reading";

export const AI_REQUEST_TIMEOUT_MS = 45000;

export const MAX_AI_QUESTION_LENGTH = 300;

export const DEFAULT_AI_CATEGORY = "general";

export const AI_READING_CATEGORIES = Object.freeze([
  {
    value: "general",
    label: "General",
    description: "Overall guidance",
    exampleQuestion: "What should I focus on right now?",
  },
  {
    value: "love",
    label: "Love",
    description: "Relationships and connections",
    exampleQuestion: "How can I build healthier relationships?",
  },
  {
    value: "career",
    label: "Career",
    description: "Work and professional growth",
    exampleQuestion: "What should I consider in my career journey?",
  },
  {
    value: "finances",
    label: "Finances",
    description: "Financial habits and priorities",
    exampleQuestion: "How can I develop healthier financial habits?",
  },
  {
    value: "personal-growth",
    label: "Personal Growth",
    description: "Self-discovery and development",
    exampleQuestion: "What personal patterns should I reflect on?",
  },
]);

export function getAIReadingCategory(value) {
  return AI_READING_CATEGORIES.find((category) => category.value === value);
}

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
