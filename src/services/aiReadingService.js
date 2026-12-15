import { AI_READING_ENDPOINT, AI_REQUEST_TIMEOUT_MS } from "../constants/ai";

import { AIReadingError } from "../errors/AIReadingError";

import {
  aiReadingResponseSchema,
  aiReadingErrorResponseSchema,
} from "../schemas/aiReadingResponseSchema";

function getErrorMessage(code, status) {
  if (status === 429) {
    return "The AI usage limit has been reached. " + "Please try again later.";
  }

  switch (code) {
    case "VALIDATION_ERROR":
      return "The reading request is invalid.";

    case "AI_TIMEOUT":
      return "The AI reading took too long.";

    case "AI_INVALID_JSON":
    case "AI_INVALID_SCHEMA":
    case "AI_EMPTY_RESPONSE":
    case "AI_RESPONSE_TOO_LARGE":
    case "AI_INCOMPLETE_RESPONSE":
      return (
        "The AI returned an incomplete or " +
        "invalid reading. Please try again."
      );

    default:
      return "Unable to generate an AI reading. " + "Please try again later.";
  }
}

export async function requestAIReading(
  payload,
  { signal, timeoutMs = AI_REQUEST_TIMEOUT_MS, fetchImpl = fetch } = {},
) {
  const controller = new AbortController();

  let timedOut = false;

  const forwardAbort = () => {
    controller.abort();
  };

  if (signal?.aborted) {
    controller.abort();
  } else {
    signal?.addEventListener("abort", forwardAbort, { once: true });
  }

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetchImpl(AI_READING_ENDPOINT, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(payload),

      signal: controller.signal,
    });

    const body = await response.json().catch((error) => {
      if (controller.signal.aborted) {
        throw error;
      }

      return null;
    });

    if (controller.signal.aborted) {
      throw new DOMException("Request aborted.", "AbortError");
    }

    if (!response.ok) {
      const parsed = aiReadingErrorResponseSchema.safeParse(body);

      const code = parsed.success
        ? parsed.data.error.code
        : response.status === 429
          ? "AI_RATE_LIMIT"
          : "AI_REQUEST_FAILED";

      throw new AIReadingError(getErrorMessage(code, response.status), {
        code,
        status: response.status,
        retryAfter: response.headers.get("Retry-After"),
      });
    }

    const parsed = aiReadingResponseSchema.safeParse(body);

    if (!parsed.success) {
      throw new AIReadingError(
        "The reading service returned an unexpected response.",
        {
          code: "AI_INVALID_RESPONSE",
          status: response.status,
        },
      );
    }

    if (parsed.data.data.category !== payload.category) {
      throw new AIReadingError(
        "The reading category does not match your request.",
        {
          code: "AI_INVALID_RESPONSE",
          status: response.status,
        },
      );
    }

    return parsed.data.data;
  } catch (error) {
    if (signal?.aborted) {
      throw new DOMException("Request cancelled.", "AbortError");
    }

    if (timedOut) {
      throw new AIReadingError(
        "The AI reading took too long. Please try again.",
        {
          code: "AI_TIMEOUT",
          cause: error,
        },
      );
    }

    if (error instanceof AIReadingError) {
      throw error;
    }

    if (error.name === "AbortError") {
      throw error;
    }

    throw new AIReadingError("Unable to connect to the reading service.", {
      code: "AI_NETWORK_ERROR",
      cause: error,
    });
  } finally {
    clearTimeout(timeoutId);

    signal?.removeEventListener("abort", forwardAbort);
  }
}
