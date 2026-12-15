export const RATE_LIMITS = Object.freeze({
  IP_PER_MINUTE: 2,
  IP_PER_DAY: 5,

  GLOBAL_PER_MINUTE: 2,
  GLOBAL_PER_DAY: 50,

  REDIS_TIMEOUT_MS: 3000,
});

export const RATE_LIMIT_WINDOWS = Object.freeze({
  MINUTE: "1 m",
  DAY: "1 d",
});
