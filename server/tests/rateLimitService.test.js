// @vitest-environment node

import { describe, it, expect, vi } from "vitest";

import { enforceRateLimits } from "../services/rateLimitService.js";

const NOW = 1_800_000_000_000;

function createLimiter(overrides = {}) {
  return {
    limit: vi.fn().mockResolvedValue({
      success: true,
      limit: 2,
      remaining: 1,
      reset: NOW + 60_000,
      pending: Promise.resolve(),
      ...overrides,
    }),
  };
}

function createDependencies() {
  const limiters = {
    ipMinute: createLimiter(),
    ipDay: createLimiter(),
    globalMinute: createLimiter(),
    globalDay: createLimiter(),
  };

  return {
    limiters,
    identifyClient: vi.fn().mockReturnValue("test-client"),
    createLimiters: vi.fn().mockReturnValue(limiters),
    now: () => NOW,
  };
}

function createRequest() {
  return new Request("http://localhost:3000/api/generate-reading", {
    method: "POST",
  });
}

describe("enforceRateLimits", () => {
  it("allows requests within all limits", async () => {
    const deps = createDependencies();

    await expect(
      enforceRateLimits(createRequest(), deps),
    ).resolves.toBeUndefined();

    for (const limiter of Object.values(deps.limiters)) {
      expect(limiter.limit).toHaveBeenCalledTimes(1);
    }
  });

  it("uses a client identifier for IP limits", async () => {
    const deps = createDependencies();

    await enforceRateLimits(createRequest(), deps);

    expect(deps.limiters.ipMinute.limit).toHaveBeenCalledWith("test-client");

    expect(deps.limiters.ipDay.limit).toHaveBeenCalledWith("test-client");
  });

  it("uses a shared identifier for global limits", async () => {
    const deps = createDependencies();

    await enforceRateLimits(createRequest(), deps);

    expect(deps.limiters.globalMinute.limit).toHaveBeenCalledWith("all-users");

    expect(deps.limiters.globalDay.limit).toHaveBeenCalledWith("all-users");
  });

  it.each([
    ["ipMinute", "IP_MINUTE_LIMIT"],
    ["ipDay", "IP_DAILY_LIMIT"],
    ["globalMinute", "GLOBAL_MINUTE_LIMIT"],
    ["globalDay", "GLOBAL_DAILY_LIMIT"],
  ])("rejects requests exceeding %s", async (key, code) => {
    const deps = createDependencies();

    deps.limiters[key] = createLimiter({
      success: false,
      remaining: 0,
    });

    await expect(
      enforceRateLimits(createRequest(), deps),
    ).rejects.toMatchObject({
      status: 429,
      code,
      retryAfter: "60",
    });
  });

  it("stops checking after a rejected limit", async () => {
    const deps = createDependencies();

    deps.limiters.ipMinute = createLimiter({
      success: false,
    });

    await expect(
      enforceRateLimits(createRequest(), deps),
    ).rejects.toMatchObject({
      status: 429,
    });

    expect(deps.limiters.ipDay.limit).not.toHaveBeenCalled();

    expect(deps.limiters.globalDay.limit).not.toHaveBeenCalled();
  });

  it("rejects requests when Redis fails", async () => {
    const deps = createDependencies();

    deps.limiters.ipMinute.limit.mockRejectedValue(
      new Error("Redis unavailable"),
    );

    await expect(
      enforceRateLimits(createRequest(), deps),
    ).rejects.toMatchObject({
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
    });
  });

  it("fails closed when the limiter times out", async () => {
    const deps = createDependencies();

    deps.limiters.ipMinute = createLimiter({
      success: true,
      reason: "timeout",
    });

    await expect(
      enforceRateLimits(createRequest(), deps),
    ).rejects.toMatchObject({
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
    });
  });
});
