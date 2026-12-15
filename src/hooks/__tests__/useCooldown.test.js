import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import { renderHook, act } from "@testing-library/react";

import { useCooldown } from "../useCooldown";

describe("useCooldown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts without a cooldown", () => {
    const { result } = renderHook(() => useCooldown());

    expect(result.current.isCoolingDown).toBe(false);

    expect(result.current.remainingSeconds).toBe(0);
  });

  it("starts a cooldown", () => {
    const { result } = renderHook(() => useCooldown());

    act(() => {
      result.current.startCooldown(60);
    });

    expect(result.current.isCoolingDown).toBe(true);

    expect(result.current.remainingSeconds).toBe(60);
  });

  it("updates the remaining time", () => {
    const { result } = renderHook(() => useCooldown());

    act(() => {
      result.current.startCooldown(60);
    });

    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(result.current.remainingSeconds).toBe(50);
  });

  it("ends the cooldown when time expires", () => {
    const { result } = renderHook(() => useCooldown());

    act(() => {
      result.current.startCooldown(5);
    });

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(result.current.isCoolingDown).toBe(false);
  });

  it("ignores invalid durations", () => {
    const { result } = renderHook(() => useCooldown());

    act(() => {
      result.current.startCooldown(-10);
    });

    expect(result.current.isCoolingDown).toBe(false);
  });
});
