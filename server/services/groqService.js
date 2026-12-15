import {
  GROQ_API_URL,
  DEFAULT_AI_MODEL,
  AI_REQUEST_TIMEOUT_MS,
  AI_GENERATION_OPTIONS,
} from "../constants/ai.js";

import { AIServiceError } from "../errors/AIServiceError.js";

function createProviderError(response) {
  const status = response.status;

  if (status === 429) {
    return new AIServiceError(
      "AI usage limit reached. Please try again later.",
      {
        code: "AI_RATE_LIMIT",
        status: 429,
        retryAfter: response.headers.get("Retry-After"),
      },
    );
  }

  if (status === 401 || status === 403) {
    return new AIServiceError("The AI service is currently unavailable.", {
      code: "AI_AUTH_ERROR",
      status: 503,
    });
  }

  if (status === 408 || status === 504) {
    return new AIServiceError("The AI service took too long to respond.", {
      code: "AI_TIMEOUT",
      status: 504,
    });
  }

  if (status >= 500) {
    return new AIServiceError("The AI provider is temporarily unavailable.", {
      code: "AI_PROVIDER_UNAVAILABLE",
      status: 503,
    });
  }

  return new AIServiceError("The AI provider could not process the request.", {
    code: "AI_PROVIDER_ERROR",
    status: 502,
  });
}

export async function generateAICompletion(
  messages,
  {
    fetchImpl = globalThis.fetch,
    apiKey = process.env.GROQ_API_KEY,
    model = process.env.GROQ_MODEL || DEFAULT_AI_MODEL,
    timeoutMs = AI_REQUEST_TIMEOUT_MS,
  } = {},
) {
  if (typeof apiKey !== "string" || !apiKey.trim()) {
    throw new AIServiceError("The AI service is not configured.", {
      code: "AI_CONFIGURATION_ERROR",
      status: 503,
    });
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    throw new AIServiceError("Invalid internal AI request.", {
      code: "AI_INVALID_MESSAGES",
      status: 500,
    });
  }

  const signal = AbortSignal.timeout(timeoutMs);

  try {
    const response = await fetchImpl(GROQ_API_URL, {
      method: "POST",

      headers: {
        Authorization: `Bearer ${apiKey.trim()}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify({
        model,
        messages,

        temperature: AI_GENERATION_OPTIONS.temperature,

        reasoning_effort: AI_GENERATION_OPTIONS.reasoning_effort,

        max_completion_tokens: AI_GENERATION_OPTIONS.max_completion_tokens,

        response_format: AI_GENERATION_OPTIONS.response_format,
      }),

      signal,
    });

    if (!response.ok) {
      throw createProviderError(response);
    }

    let data;

    try {
      data = await response.json();
    } catch (error) {
      if (signal.aborted) {
        throw error;
      }

      throw new AIServiceError(
        "The AI provider returned an invalid response.",
        {
          code: "AI_INVALID_RESPONSE",
          status: 502,
          cause: error,
        },
      );
    }

    const choice = data?.choices?.[0];
    const content = choice?.message?.content;

    if (choice?.finish_reason === "length") {
      throw new AIServiceError("The AI reading was incomplete.", {
        code: "AI_INCOMPLETE_RESPONSE",
        status: 502,
      });
    }

    if (typeof content !== "string" || !content.trim()) {
      throw new AIServiceError("The AI provider returned an empty reading.", {
        code: "AI_EMPTY_RESPONSE",
        status: 502,
      });
    }

    return {
      content: content.trim(),
      model: data.model || model,
      usage: data.usage ?? null,
    };
  } catch (error) {
    if (error instanceof AIServiceError) {
      throw error;
    }

    if (
      signal.aborted ||
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      throw new AIServiceError("The AI service took too long to respond.", {
        code: "AI_TIMEOUT",
        status: 504,
        cause: error,
      });
    }

    throw new AIServiceError("Unable to connect to the AI provider.", {
      code: "AI_NETWORK_ERROR",
      status: 503,
      cause: error,
    });
  }
}
