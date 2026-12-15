import { createHmac } from "node:crypto";
import { isIP } from "node:net";

import { AIServiceError } from "../errors/AIServiceError.js";

export function getClientIdentifier(
  request,
  {
    environment = process.env.VERCEL_ENV || "development",
    secret = process.env.RATE_LIMIT_IP_SECRET,
  } = {},
) {
  if (!secret || secret.length < 32) {
    throw new AIServiceError("AI protection is not configured.", {
      code: "RATE_LIMIT_CONFIGURATION_ERROR",
      status: 503,
    });
  }

  let ip;

  if (environment === "development") {
    ip = "127.0.0.1";
  } else {
    ip = request.headers.get("x-forwarded-for")?.trim();
  }

  if (!ip || !isIP(ip)) {
    throw new AIServiceError("Unable to verify the request origin.", {
      code: "CLIENT_IDENTIFIER_UNAVAILABLE",
      status: 503,
    });
  }

  return createHmac("sha256", secret).update(ip).digest("hex");
}
