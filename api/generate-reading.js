import {
  successResponse,
  errorResponse,
  methodNotAllowed,
} from "../server/utils/http.js";

import { validateReadingRequest } from "../server/utils/validateReadingRequest.js";

import { READING_LIMITS } from "../server/constants/reading.js";

import { AIServiceError } from "../server/errors/AIServiceError.js";

import { generateAIReading } from "../server/services/aiReadingService.js";

import { generateMockReading } from "../server/services/mockReadingService.js";

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return methodNotAllowed(["POST"]);
    }

    const contentType = request.headers
      .get("content-type")
      ?.split(";")[0]
      .trim()
      .toLowerCase();

    if (contentType !== "application/json") {
      return errorResponse(
        "Content-Type must be application/json.",
        415,
        "UNSUPPORTED_MEDIA_TYPE",
      );
    }

    try {
      const rawBody = await request.text();

      const bodySize = new TextEncoder().encode(rawBody).byteLength;

      if (bodySize > READING_LIMITS.REQUEST_BYTES) {
        return errorResponse(
          "Request payload is too large.",
          413,
          "PAYLOAD_TOO_LARGE",
        );
      }

      let body;

      try {
        body = JSON.parse(rawBody);
      } catch {
        return errorResponse("Invalid JSON request body.", 400, "INVALID_JSON");
      }

      const validation = validateReadingRequest(body);

      if (!validation.valid) {
        return errorResponse(validation.error, 400, "VALIDATION_ERROR");
      }

      const aiEnabled = process.env.AI_ENABLED === "true";

      if (!aiEnabled) {
        const reading = generateMockReading(validation.data);

        return successResponse(reading);
      }

      const reading = await generateAIReading(validation.data);

      if (reading.usage) {
        console.info("AI reading generated:", {
          model: reading.model,

          promptVersion: reading.promptVersion,

          promptTokens: reading.usage.prompt_tokens,

          completionTokens: reading.usage.completion_tokens,

          totalTokens: reading.usage.total_tokens,
        });
      }

      // Keep provider usage information on the server.
      return successResponse({
        title: reading.title,
        summary: reading.summary,
        guidance: reading.guidance,
        reflectionQuestion: reading.reflectionQuestion,
        category: reading.category,
        source: reading.source,
      });
    } catch (error) {
      if (error instanceof AIServiceError) {
        console.warn("AI reading failed:", error.code);

        const headers = error.retryAfter
          ? { "Retry-After": error.retryAfter }
          : {};

        return errorResponse(error.message, error.status, error.code, headers);
      }

      console.error("Reading endpoint failed:", error.name);

      return errorResponse(
        "Unable to process the reading request.",
        500,
        "INTERNAL_SERVER_ERROR",
      );
    }
  },
};
