import { aiReadingSchema } from "../schemas/aiReadingSchema.js";

import { AIServiceError } from "../errors/AIServiceError.js";

const MAX_RAW_RESPONSE_LENGTH = 16000;

export function parseAIReading(content) {
  if (typeof content !== "string" || !content.trim()) {
    throw new AIServiceError("The AI returned an empty or invalid response.", {
      code: "AI_EMPTY_RESPONSE",
      status: 502,
    });
  }

  if (content.length > MAX_RAW_RESPONSE_LENGTH) {
    throw new AIServiceError("The AI response exceeded the allowed size.", {
      code: "AI_RESPONSE_TOO_LARGE",
      status: 502,
    });
  }

  let parsed;

  try {
    parsed = JSON.parse(content.trim());
  } catch (error) {
    throw new AIServiceError("The AI returned malformed JSON.", {
      code: "AI_INVALID_JSON",
      status: 502,
      cause: error,
    });
  }

  const result = aiReadingSchema.safeParse(parsed);

  if (!result.success) {
    throw new AIServiceError(
      "The AI response did not match the reading schema.",
      {
        code: "AI_INVALID_SCHEMA",
        status: 502,
      },
    );
  }

  return result.data;
}
