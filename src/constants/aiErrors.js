export const AI_RATE_LIMIT_CODES = Object.freeze([
  "IP_MINUTE_LIMIT",
  "IP_DAILY_LIMIT",
  "GLOBAL_MINUTE_LIMIT",
  "GLOBAL_DAILY_LIMIT",
  "AI_RATE_LIMIT",
]);

export const AI_DAILY_LIMIT_CODES = Object.freeze([
  "IP_DAILY_LIMIT",
  "GLOBAL_DAILY_LIMIT",
]);

export const AI_ERROR_MESSAGES = Object.freeze({
  IP_MINUTE_LIMIT: "Please wait a moment before requesting another AI reading.",

  IP_DAILY_LIMIT: "You have reached your daily AI reading limit.",

  GLOBAL_MINUTE_LIMIT: "AI readings are busy. Please try again shortly.",

  GLOBAL_DAILY_LIMIT: "The daily AI reading quota has been reached.",

  AI_RATE_LIMIT: "The AI service has reached its usage limit.",

  RATE_LIMIT_UNAVAILABLE: "AI readings are temporarily unavailable.",

  RATE_LIMIT_CONFIGURATION_ERROR: "AI readings are temporarily unavailable.",

  CLIENT_IDENTIFIER_UNAVAILABLE: "AI readings are temporarily unavailable.",
});
