import { describe, expect, it, vi } from "vitest";

import { loadTarotDeck } from "../deckService";

import { createMockApiResponse } from "../../test/fixtures";

describe("loadTarotDeck", () => {
  it("uses the API when available", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,

        json: async () => createMockApiResponse(),
      }),
    );

    const result = await loadTarotDeck();

    expect(result.source).toBe("api");

    expect(result.cards).toHaveLength(78);
  });

  it("uses the local deck when the API fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("API unavailable")),
    );

    vi.spyOn(console, "warn").mockImplementation(() => {});

    const result = await loadTarotDeck();

    expect(result.source).toBe("local");

    expect(result.cards).toHaveLength(78);
  });

  it("does not use fallback for cancelled requests", async () => {
    const controller = new AbortController();

    controller.abort();

    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockRejectedValue(new DOMException("Request aborted", "AbortError")),
    );

    await expect(
      loadTarotDeck({
        signal: controller.signal,
      }),
    ).rejects.toThrow();
  });
});
