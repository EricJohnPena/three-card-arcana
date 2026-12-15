export class AIServiceError extends Error {
  constructor(
    message,
    { code = "AI_SERVICE_ERROR", status = 502, retryAfter = null, cause } = {},
  ) {
    super(message, { cause });

    this.name = "AIServiceError";
    this.code = code;
    this.status = status;
    this.retryAfter = retryAfter;
  }
}
