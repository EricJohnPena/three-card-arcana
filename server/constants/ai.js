export const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export const DEFAULT_AI_MODEL = "openai/gpt-oss-20b";

export const AI_REQUEST_TIMEOUT_MS = 25000;

export const AI_GENERATION_OPTIONS = Object.freeze({
  temperature: 0.7,

  reasoning_effort: "low",

  max_completion_tokens: 1600,

  response_format: Object.freeze({
    type: "json_object",
  }),
});
