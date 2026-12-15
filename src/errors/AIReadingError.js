export class AIReadingError extends Error {
  constructor(
    message,
    { code = "AI_REQUEST_FAILED", status, retryAfter = null, cause } = {},
  ) {
    super(message, { cause });

    this.name = "AIReadingError";
    this.code = code;
    this.status = status;
    this.retryAfter = retryAfter;
  }
}
