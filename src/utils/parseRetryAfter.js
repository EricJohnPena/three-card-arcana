export function parseRetryAfter(value, now = Date.now()) {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  const normalized = value.trim();

  if (/^\d+$/.test(normalized)) {
    const seconds = Number(normalized);

    return Number.isSafeInteger(seconds) ? seconds : null;
  }

  const retryDate = Date.parse(normalized);

  if (Number.isNaN(retryDate)) {
    return null;
  }

  return Math.max(0, Math.ceil((retryDate - now) / 1000));
}
