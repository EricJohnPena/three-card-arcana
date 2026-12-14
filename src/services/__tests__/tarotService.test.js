import { describe, expect, it, vi } from "vitest";

import { getTarotCards } from "../tarotService";

import { createMockApiResponse } from "../../test/fixtures";

import { API_TIMEOUT_MS } from "../../constants/tarot";

function mockResponse(data, options = {}) {
  const { ok = true, status = 200 } = options;

  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok,
      status,
      json: async () => data,
    }),
  );
}

describe("getTarotCards", () => {
  it("returns a complete deck", async () => {
    mockResponse(createMockApiResponse());

    const cards = await getTarotCards();

    expect(cards).toHaveLength(78);
  });

  it("normalizes the API card properties", async () => {
    mockResponse(createMockApiResponse());

    const cards = await getTarotCards();

    expect(cards[0]).toMatchObject({
      id: "ar00",
      name: "The Fool",
      arcana: "major",
      uprightMeaning: "Growth and reflection.",
      reversedMeaning: "Challenges and reconsideration.",
    });
  });

  it("returns unique card identifiers", async () => {
    mockResponse(createMockApiResponse());

    const cards = await getTarotCards();

    const ids = new Set(cards.map((card) => card.id));

    expect(ids.size).toBe(78);
  });

  it("rejects an unsuccessful HTTP response", async () => {
    mockResponse(
      {},
      {
        ok: false,
        status: 503,
      },
    );

    await expect(getTarotCards()).rejects.toThrow();
  });

  it("rejects an invalid response structure", async () => {
    mockResponse({
      invalid: true,
    });

    await expect(getTarotCards()).rejects.toThrow();
  });

  it("rejects an incomplete deck", async () => {
    const response = createMockApiResponse();

    response.cards.pop();

    mockResponse(response);

    await expect(getTarotCards()).rejects.toThrow();
  });

  it("rejects duplicate card identifiers", async () => {
    const response = createMockApiResponse();

    response.cards[1].name_short = response.cards[0].name_short;

    mockResponse(response);

    await expect(getTarotCards()).rejects.toThrow();
  });

  it("rejects invalid card properties", async () => {
    const response = createMockApiResponse();

    response.cards[0].meaning_up = null;

    mockResponse(response);

    await expect(getTarotCards()).rejects.toThrow();
  });

  it("handles a network failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("Network unavailable")),
    );

    await expect(getTarotCards()).rejects.toThrow();
  });

  it("rejects when the request times out", async () => {
    vi.useFakeTimers();

    vi.stubGlobal(
      "fetch",
      vi.fn((url, { signal }) => {
        return new Promise((resolve, reject) => {
          signal.addEventListener(
            "abort",
            () => {
              reject(new DOMException("Request aborted", "AbortError"));
            },
            { once: true },
          );
        });
      }),
    );

    const assertion = expect(getTarotCards()).rejects.toThrow(/timed out/i);

    await vi.advanceTimersByTimeAsync(API_TIMEOUT_MS);

    await assertion;
  });
});
