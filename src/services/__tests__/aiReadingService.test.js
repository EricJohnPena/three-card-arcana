// @vitest-environment node

import { describe, it, expect, vi } from "vitest";

import { requestAIReading } from "../aiReadingService";

const payload = {
  category: "general",
  question: "",
  cards: [],
};

const reading = {
  title: "A Journey Toward Renewal",
  summary: "An interpretation of the spread.",
  guidance: "Reflect on your values.",
  reflectionQuestion: "What matters to you?",
  category: "general",
  source: "ai",
};

function jsonResponse(body, options = {}) {
  return new Response(JSON.stringify(body), {
    status: 200,
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

describe("requestAIReading", () => {
  it("returns a successful AI reading", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: true,
        data: reading,
      }),
    );

    const result = await requestAIReading(payload, { fetchImpl });

    expect(result).toEqual(reading);
  });

  it("accepts a mock reading", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: true,
        data: {
          ...reading,
          source: "mock",
        },
      }),
    );

    const result = await requestAIReading(payload, { fetchImpl });

    expect(result.source).toBe("mock");
  });

  it("sends the expected POST request", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: true,
        data: reading,
      }),
    );

    await requestAIReading(payload, {
      fetchImpl,
    });

    expect(fetchImpl).toHaveBeenCalledWith(
      "/api/generate-reading",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify(payload),
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
  });

  it("rejects invalid successful responses", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: true,
        data: {
          title: "Incomplete reading",
        },
      }),
    );

    await expect(
      requestAIReading(payload, { fetchImpl }),
    ).rejects.toMatchObject({
      code: "AI_INVALID_RESPONSE",
    });
  });

  it("rejects a mismatched category", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: true,
        data: {
          ...reading,
          category: "career",
        },
      }),
    );

    await expect(
      requestAIReading(payload, { fetchImpl }),
    ).rejects.toMatchObject({
      code: "AI_INVALID_RESPONSE",
    });
  });

  it("handles rate limits", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse(
        {
          success: false,
          error: {
            code: "AI_RATE_LIMIT",
            message: "Rate limited.",
          },
        },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
          },
        },
      ),
    );

    await expect(
      requestAIReading(payload, { fetchImpl }),
    ).rejects.toMatchObject({
      code: "AI_RATE_LIMIT",
      status: 429,
      retryAfter: "60",
    });
  });

  it("handles network failures", async () => {
    const fetchImpl = vi
      .fn()
      .mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(
      requestAIReading(payload, { fetchImpl }),
    ).rejects.toMatchObject({
      code: "AI_NETWORK_ERROR",
    });
  });

  it("handles invalid JSON responses", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response("<html>Error</html>"));

    await expect(
      requestAIReading(payload, { fetchImpl }),
    ).rejects.toMatchObject({
      code: "AI_INVALID_RESPONSE",
    });
  });

  it("handles request timeouts", async () => {
    const fetchImpl = vi.fn(
      (_, { signal }) =>
        new Promise((resolve, reject) => {
          signal.addEventListener(
            "abort",
            () => reject(new DOMException("Aborted", "AbortError")),
            { once: true },
          );
        }),
    );

    await expect(
      requestAIReading(payload, {
        fetchImpl,
        timeoutMs: 10,
      }),
    ).rejects.toMatchObject({
      code: "AI_TIMEOUT",
    });
  });

  it("supports external cancellation", async () => {
    const controller = new AbortController();

    const fetchImpl = vi.fn(
      (_, { signal }) =>
        new Promise((resolve, reject) => {
          signal.addEventListener(
            "abort",
            () => reject(new DOMException("Aborted", "AbortError")),
            { once: true },
          );
        }),
    );

    const pending = requestAIReading(payload, {
      fetchImpl,
      signal: controller.signal,
    });

    const assertion = expect(pending).rejects.toMatchObject({
      name: "AbortError",
    });

    controller.abort();

    await assertion;
  });
});
