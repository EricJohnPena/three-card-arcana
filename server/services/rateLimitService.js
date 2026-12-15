import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

import { RATE_LIMITS, RATE_LIMIT_WINDOWS } from "../constants/rateLimit.js";

import { AIServiceError } from "../errors/AIServiceError.js";
import { getClientIdentifier } from "../utils/getClientIdentifier.js";

let cachedLimiters = null;

function getLimiters() {
  if (cachedLimiters) {
    return cachedLimiters;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const namespace = process.env.RATE_LIMIT_NAMESPACE;

  if (!url || !token || !namespace) {
    throw new AIServiceError("AI protection is not configured.", {
      code: "RATE_LIMIT_CONFIGURATION_ERROR",
      status: 503,
    });
  }

  const redis = new Redis({
    url,
    token,
  });

  const options = {
    redis,
    analytics: false,
    timeout: RATE_LIMITS.REDIS_TIMEOUT_MS,
  };

  cachedLimiters = {
    ipMinute: new Ratelimit({
      ...options,
      prefix: `${namespace}:ip:minute`,
      limiter: Ratelimit.slidingWindow(
        RATE_LIMITS.IP_PER_MINUTE,
        RATE_LIMIT_WINDOWS.MINUTE,
      ),
    }),

    ipDay: new Ratelimit({
      ...options,
      prefix: `${namespace}:ip:day`,
      limiter: Ratelimit.fixedWindow(
        RATE_LIMITS.IP_PER_DAY,
        RATE_LIMIT_WINDOWS.DAY,
      ),
    }),

    globalMinute: new Ratelimit({
      ...options,
      prefix: `${namespace}:global:minute`,
      limiter: Ratelimit.slidingWindow(
        RATE_LIMITS.GLOBAL_PER_MINUTE,
        RATE_LIMIT_WINDOWS.MINUTE,
      ),
    }),

    globalDay: new Ratelimit({
      ...options,
      prefix: `${namespace}:global:day`,
      limiter: Ratelimit.fixedWindow(
        RATE_LIMITS.GLOBAL_PER_DAY,
        RATE_LIMIT_WINDOWS.DAY,
      ),
    }),
  };

  return cachedLimiters;
}

export async function enforceRateLimits(
  request,
  {
    identifyClient = getClientIdentifier,
    createLimiters = getLimiters,
    now = Date.now,
  } = {},
) {
  try {
    const identifier = identifyClient(request);
    const limiters = createLimiters();

    const checks = [
      {
        limiter: limiters.ipMinute,
        identifier,
        code: "IP_MINUTE_LIMIT",
        message: "Too many requests. Please wait before trying again.",
      },
      {
        limiter: limiters.ipDay,
        identifier,
        code: "IP_DAILY_LIMIT",
        message: "You have reached your daily AI reading limit.",
      },
      {
        limiter: limiters.globalMinute,
        identifier: "all-users",
        code: "GLOBAL_MINUTE_LIMIT",
        message: "AI readings are busy. Please try again shortly.",
      },
      {
        limiter: limiters.globalDay,
        identifier: "all-users",
        code: "GLOBAL_DAILY_LIMIT",
        message: "The daily AI reading quota has been reached.",
      },
    ];

    for (const check of checks) {
      const result = await check.limiter.limit(check.identifier);

      await result.pending;

      // Upstash can allow requests on timeout.
      // Our application must reject those requests.
      if (result.reason === "timeout") {
        throw new AIServiceError("AI protection is temporarily unavailable.", {
          code: "RATE_LIMIT_UNAVAILABLE",
          status: 503,
        });
      }

      if (!result.success) {
        const retryAfter = Math.max(
          1,
          Math.ceil((result.reset - now()) / 1000),
        );

        throw new AIServiceError(check.message, {
          code: check.code,
          status: 429,
          retryAfter: String(retryAfter),
        });
      }
    }
  } catch (error) {
    if (error instanceof AIServiceError) {
      throw error;
    }

    throw new AIServiceError("AI protection is temporarily unavailable.", {
      code: "RATE_LIMIT_UNAVAILABLE",
      status: 503,
      cause: error,
    });
  }
}
