import {
  successResponse,
  errorResponse,
  methodNotAllowed,
} from "../server/utils/http.js";

import { validateReadingRequest } from "../server/utils/validateReadingRequest.js";

import { READING_LIMITS } from "../server/constants/reading.js";

export default {
  async fetch(request) {
    // Only accept POST requests.
    if (request.method !== "POST") {
      return methodNotAllowed(["POST"]);
    }

    // Require JSON content.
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
      // Read and check the request body.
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

      // Validate incoming data.
      const validation = validateReadingRequest(body);

      if (!validation.valid) {
        return errorResponse(validation.error, 400, "VALIDATION_ERROR");
      }

      const { category, cards } = validation.data;

      const [past, present, future] = cards;

      // Temporary mock response.
      return successResponse({
        title: "Your Three-Card Journey",

        summary:
          `Your reading begins with ${past.name}, ` +
          `continues with ${present.name}, ` +
          `and concludes with ${future.name}. ` +
          `Consider how these symbols relate to your ` +
          `experiences and current choices.`,

        guidance:
          "Take time to reflect on what these cards " +
          "represent in your life.",

        reflectionQuestion:
          "What lessons from your past can help " +
          "guide your present decisions?",

        category,
        source: "mock",
      });
    } catch (error) {
      console.error("Reading endpoint failed:", error.name);

      return errorResponse(
        "Unable to process the reading request.",
        500,
        "INTERNAL_SERVER_ERROR",
      );
    }
  },
};
