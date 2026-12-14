// @vitest-environment node

import { describe, it, expect, vi } from "vitest";

import { generateAICompletion } from "../services/groqService.js";

import { GROQ_API_URL } from "../constants/ai.js";

const messages = [
  {
    role: "system",
    content: "Interpret tarot symbolically.",
  },
  {
    role: "user",
    content: "Interpret The Fool.",
  },
];

function createSuccessResponse() {
  return Response.json({
    model: "openai/gpt-oss-20b",

    choices: [
      {
        finish_reason: "stop",
        message: {
          content: "A journey of new beginnings.",
        },
      },
    ],

    usage: {
      prompt_tokens: 100,
      completion_tokens: 50,
      total_tokens: 150,
    },
  });
}

describe("generateAICompletion", () => {
  it("returns generated AI content", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(createSuccessResponse());

    const result = await generateAICompletion(messages, {
      fetchImpl,
      apiKey: "test-key",
    });

    expect(result.content).toBe("A journey of new beginnings.");
  });

  it("returns model and token usage", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(createSuccessResponse());

    const result = await generateAICompletion(messages, {
      fetchImpl,
      apiKey: "test-key",
    });

    expect(result.model).toBe("openai/gpt-oss-20b");
    expect(result.usage.total_tokens).toBe(150);
  });

  it("sends an authenticated POST request", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(createSuccessResponse());

    await generateAICompletion(messages, {
      fetchImpl,
      apiKey: "test-key",
    });

    expect(fetchImpl).toHaveBeenCalledOnce();

    const [url, options] = fetchImpl.mock.calls[0];

    expect(url).toBe(GROQ_API_URL);
    expect(options.method).toBe("POST");

    expect(options.headers.Authorization).toBe("Bearer test-key");

    const requestBody = JSON.parse(options.body);

    expect(requestBody.messages).toEqual(messages);

    expect(requestBody.response_format).toEqual({
      type: "json_object",
    });

    expect(requestBody.max_completion_tokens).toBe(1600);
  });

  it("rejects missing API keys without making a request", async () => {
    const fetchImpl = vi.fn();

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "",
      }),
    ).rejects.toMatchObject({
      code: "AI_CONFIGURATION_ERROR",
      status: 503,
    });

    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rejects empty messages", async () => {
    const fetchImpl = vi.fn();

    await expect(
      generateAICompletion([], {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_INVALID_MESSAGES",
    });

    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("handles rate limits", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      new Response(null, {
        status: 429,
        headers: {
          "Retry-After": "60",
        },
      }),
    );

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_RATE_LIMIT",
      status: 429,
      retryAfter: "60",
    });
  });

  it("handles authentication failures", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 401 }));

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_AUTH_ERROR",
      status: 503,
    });
  });

  it("handles provider server failures", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 500 }));

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_PROVIDER_UNAVAILABLE",
      status: 503,
    });
  });

  it("handles network failures", async () => {
    const fetchImpl = vi
      .fn()
      .mockRejectedValue(new TypeError("Network failure"));

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_NETWORK_ERROR",
      status: 503,
    });
  });

  it("handles timeout errors", async () => {
    const fetchImpl = vi
      .fn()
      .mockRejectedValue(new DOMException("Request timed out", "TimeoutError"));

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_TIMEOUT",
      status: 504,
    });
  });

  it("rejects empty AI responses", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      Response.json({
        choices: [
          {
            message: {
              content: "   ",
            },
          },
        ],
      }),
    );

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_EMPTY_RESPONSE",
      status: 502,
    });
  });

  it("rejects malformed provider JSON", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      new Response("invalid json", {
        status: 200,
      }),
    );

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_INVALID_RESPONSE",
      status: 502,
    });
  });

  it("rejects truncated AI responses", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      Response.json({
        choices: [
          {
            finish_reason: "length",
            message: {
              content: "An incomplete interpretation",
            },
          },
        ],
      }),
    );

    await expect(
      generateAICompletion(messages, {
        fetchImpl,
        apiKey: "test-key",
      }),
    ).rejects.toMatchObject({
      code: "AI_INCOMPLETE_RESPONSE",
      status: 502,
    });
  });
});
