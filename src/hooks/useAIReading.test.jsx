import { describe, it, expect, vi } from "vitest";

import { renderHook, act } from "@testing-library/react";

import { useAIReading } from "./useAIReading";

const cards = [
  {
    id: "ar00",
    name: "The Fool",
    position: "Past",
    isReversed: false,
    meaning: "New beginnings.",
  },
  {
    id: "ar16",
    name: "The Tower",
    position: "Present",
    isReversed: true,
    meaning: "Resistance to change.",
  },
  {
    id: "ar17",
    name: "The Star",
    position: "Future",
    isReversed: false,
    meaning: "Hope and renewal.",
  },
];

const reading = {
  title: "Renewal",
  summary: "A connected interpretation.",
  guidance: "Reflect on your choices.",
  reflectionQuestion: "What matters to you?",
  category: "general",
  source: "ai",
};

function deferred() {
  let resolve;
  let reject;

  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return {
    promise,
    resolve,
    reject,
  };
}

describe("useAIReading", () => {
  it("starts in the idle state", () => {
    const { result } = renderHook(() => useAIReading());

    expect(result.current.status).toBe("idle");
    expect(result.current.reading).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it("generates a successful reading", async () => {
    const request = vi.fn().mockResolvedValue(reading);

    const { result } = renderHook(() => useAIReading({ request }));

    await act(async () => {
      await result.current.generate(cards);
    });

    expect(result.current.isSuccess).toBe(true);

    expect(result.current.reading).toEqual(reading);
  });

  it("exposes loading state", async () => {
    const pending = deferred();

    const request = vi.fn().mockReturnValue(pending.promise);

    const { result } = renderHook(() => useAIReading({ request }));

    let generation;

    act(() => {
      generation = result.current.generate(cards);
    });

    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      pending.resolve(reading);
      await generation;
    });

    expect(result.current.isLoading).toBe(false);
  });

  it("handles generation failures", async () => {
    const error = new Error("AI unavailable");

    const request = vi.fn().mockRejectedValue(error);

    const { result } = renderHook(() => useAIReading({ request }));

    await act(async () => {
      await result.current.generate(cards);
    });

    expect(result.current.isError).toBe(true);
    expect(result.current.error).toBe(error);
    expect(result.current.reading).toBeNull();
  });

  it("rejects invalid spreads before requesting AI", async () => {
    const request = vi.fn();

    const { result } = renderHook(() => useAIReading({ request }));

    await act(async () => {
      await result.current.generate([]);
    });

    expect(result.current.isError).toBe(true);
    expect(request).not.toHaveBeenCalled();
  });

  it("prevents duplicate concurrent requests", async () => {
    const pending = deferred();

    const request = vi.fn().mockReturnValue(pending.promise);

    const { result } = renderHook(() => useAIReading({ request }));

    let generation;

    act(() => {
      generation = result.current.generate(cards);

      void result.current.generate(cards);
    });

    expect(request).toHaveBeenCalledOnce();

    await act(async () => {
      pending.resolve(reading);
      await generation;
    });
  });

  it("resets a completed reading", async () => {
    const request = vi.fn().mockResolvedValue(reading);

    const { result } = renderHook(() => useAIReading({ request }));

    await act(async () => {
      await result.current.generate(cards);
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.status).toBe("idle");
    expect(result.current.reading).toBeNull();
  });

  it("cancels a pending request", async () => {
    const pending = deferred();

    const request = vi.fn().mockReturnValue(pending.promise);

    const { result } = renderHook(() => useAIReading({ request }));

    let generation;

    act(() => {
      generation = result.current.generate(cards);
    });

    const signal = request.mock.calls[0][1].signal;

    act(() => {
      result.current.cancel();
    });

    expect(signal.aborted).toBe(true);
    expect(result.current.status).toBe("idle");

    await act(async () => {
      pending.resolve(reading);
      await generation;
    });

    expect(result.current.reading).toBeNull();
  });

  it("ignores stale responses", async () => {
    const oldRequest = deferred();
    const newRequest = deferred();

    const request = vi
      .fn()
      .mockReturnValueOnce(oldRequest.promise)
      .mockReturnValueOnce(newRequest.promise);

    const { result } = renderHook(() => useAIReading({ request }));

    let oldGeneration;
    let newGeneration;

    act(() => {
      oldGeneration = result.current.generate(cards);
    });

    act(() => {
      result.current.reset();

      newGeneration = result.current.generate(cards);
    });

    const newReading = {
      ...reading,
      title: "New reading",
    };

    await act(async () => {
      newRequest.resolve(newReading);
      await newGeneration;
    });

    await act(async () => {
      oldRequest.resolve(reading);
      await oldGeneration;
    });

    expect(result.current.reading).toEqual(newReading);
  });

  it("cancels pending requests on unmount", async () => {
    const pending = deferred();

    const request = vi.fn().mockReturnValue(pending.promise);

    const { result, unmount } = renderHook(() => useAIReading({ request }));

    let generation;

    act(() => {
      generation = result.current.generate(cards);
    });

    const signal = request.mock.calls[0][1].signal;

    unmount();

    expect(signal.aborted).toBe(true);

    await act(async () => {
      pending.resolve(reading);
      await generation;
    });
  });
});
