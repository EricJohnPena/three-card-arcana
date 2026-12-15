import { AIServiceError } from "../errors/AIServiceError.js";
import { READING_LIMITS } from "../constants/reading.js";

export async function readJsonBody(
  request,
  maxBytes = READING_LIMITS.REQUEST_BYTES,
) {
  const contentLength = request.headers.get("content-length");

  if (contentLength !== null && Number(contentLength) > maxBytes) {
    throw new AIServiceError("Request payload is too large.", {
      code: "PAYLOAD_TOO_LARGE",
      status: 413,
    });
  }

  if (!request.body) {
    throw new AIServiceError("Invalid JSON request body.", {
      code: "INVALID_JSON",
      status: 400,
    });
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();

  let totalBytes = 0;
  let rawBody = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      totalBytes += value.byteLength;

      if (totalBytes > maxBytes) {
        await reader.cancel();

        throw new AIServiceError("Request payload is too large.", {
          code: "PAYLOAD_TOO_LARGE",
          status: 413,
        });
      }

      rawBody += decoder.decode(value, {
        stream: true,
      });
    }

    rawBody += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  try {
    return JSON.parse(rawBody);
  } catch {
    throw new AIServiceError("Invalid JSON request body.", {
      code: "INVALID_JSON",
      status: 400,
    });
  }
}
