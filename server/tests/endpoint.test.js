// @vitest-environment node

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import healthHandler from "../../api/health.js";
import readingHandler from "../../api/generate-reading.js";

import { AIServiceError } from "../errors/AIServiceError.js";

import { generateAIReading } from "../services/aiReadingService.js";

import { enforceRateLimits } from "../services/rateLimitService.js";

const BASE_URL = "http://localhost:3000";

// Mock the AI service to prevent real API requests.
vi.mock("../services/aiReadingService.js", () => ({
  generateAIReading: vi.fn(),
}));

// Mock the rate-limiting service to prevent real Redis requests.
vi.mock("../services/rateLimitService.js", () => ({
  enforceRateLimits: vi.fn(),
}));

// Reset the environment and mocks before every test.
beforeEach(() => {
  vi.stubEnv("AI_ENABLED", "false");

  vi.resetAllMocks();

  // Allow requests by default unless a test specifies otherwise.
  vi.mocked(enforceRateLimits).mockResolvedValue(undefined);
});

// Restore environment variables after every test.
afterEach(() => {
  vi.unstubAllEnvs();
});

// Shared request helper.
function createAIReadingRequest() {
  return new Request(`${BASE_URL}/api/generate-reading`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      category: "general",
      question: "",

      cards: [
        {
          id: "ar00",
          name: "The Fool",
          position: "Past",
          orientation: "upright",
          meaning: "New beginnings.",
        },
        {
          id: "ar16",
          name: "The Tower",
          position: "Present",
          orientation: "reversed",
          meaning: "Resistance to change.",
        },
        {
          id: "ar17",
          name: "The Star",
          position: "Future",
          orientation: "upright",
          meaning: "Hope and renewal.",
        },
      ],
    }),
  });
}

// ========================================
// Health endpoint tests
// ========================================

describe("GET /api/health", () => {
  it("returns a healthy service response", async () => {
    const request = new Request(`${BASE_URL}/api/health`);

    const response = await healthHandler.fetch(request);

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("healthy");
  });

  it("rejects POST requests", async () => {
    const request = new Request(`${BASE_URL}/api/health`, {
      method: "POST",
    });

    const response = await healthHandler.fetch(request);

    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("GET");
  });
});

// ========================================
// Reading endpoint validation tests
// ========================================

describe("POST /api/generate-reading", () => {
  it("rejects GET requests", async () => {
    const request = new Request(`${BASE_URL}/api/generate-reading`);

    const response = await readingHandler.fetch(request);

    expect(response.status).toBe(405);
  });

  it("rejects unsupported content types", async () => {
    const request = new Request(`${BASE_URL}/api/generate-reading`, {
      method: "POST",

      headers: {
        "Content-Type": "text/plain",
      },

      body: "invalid content",
    });

    const response = await readingHandler.fetch(request);

    expect(response.status).toBe(415);
  });

  it("rejects malformed JSON", async () => {
    const request = new Request(`${BASE_URL}/api/generate-reading`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: "{ invalid json",
    });

    const response = await readingHandler.fetch(request);

    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error.code).toBe("INVALID_JSON");
  });

  it("rejects oversized request bodies", async () => {
    const request = new Request(`${BASE_URL}/api/generate-reading`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        question: "a".repeat(33000),
      }),
    });

    const response = await readingHandler.fetch(request);

    expect(response.status).toBe(413);
  });

  it("rejects invalid reading data", async () => {
    const request = new Request(`${BASE_URL}/api/generate-reading`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        category: "general",
        cards: [],
      }),
    });

    const response = await readingHandler.fetch(request);

    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error.code).toBe("VALIDATION_ERROR");

    expect(enforceRateLimits).not.toHaveBeenCalled();
    expect(generateAIReading).not.toHaveBeenCalled();
  });

  it("returns a mock reading for valid data", async () => {
    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.source).toBe("mock");

    expect(body.data.summary).toContain("The Fool");
    expect(body.data.summary).toContain("The Tower");
    expect(body.data.summary).toContain("The Star");
  });
});

// ========================================
// AI reading endpoint integration tests
// ========================================

describe("AI reading endpoint integration", () => {
  it("returns an AI reading when enabled", async () => {
    vi.stubEnv("AI_ENABLED", "true");

    vi.mocked(generateAIReading).mockResolvedValue({
      title: "AI Reading",
      summary: "A journey toward renewal.",
      guidance: "Reflect on your choices.",
      reflectionQuestion: "What matters to you?",
      category: "general",
      source: "ai",
      model: "test-model",
      usage: null,
      promptVersion: "2.0.0",
    });

    const request = createAIReadingRequest();

    const response = await readingHandler.fetch(request);

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.source).toBe("ai");

    expect(enforceRateLimits).toHaveBeenCalledOnce();

    expect(enforceRateLimits).toHaveBeenCalledWith(request);

    expect(generateAIReading).toHaveBeenCalledOnce();

    // Rate limiting must happen before AI generation.
    expect(enforceRateLimits.mock.invocationCallOrder[0]).toBeLessThan(
      generateAIReading.mock.invocationCallOrder[0],
    );

    // Provider metadata must remain on the server.
    expect(body.data).not.toHaveProperty("usage");
    expect(body.data).not.toHaveProperty("model");
    expect(body.data).not.toHaveProperty("promptVersion");
  });

  it("does not call AI when disabled", async () => {
    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.data.source).toBe("mock");

    expect(generateAIReading).not.toHaveBeenCalled();
  });

  it("returns an appropriate rate limit response", async () => {
    vi.stubEnv("AI_ENABLED", "true");

    vi.mocked(generateAIReading).mockRejectedValue(
      new AIServiceError("AI usage limit reached.", {
        code: "AI_RATE_LIMIT",
        status: 429,
        retryAfter: "60",
      }),
    );

    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(429);
    expect(body.error.code).toBe("AI_RATE_LIMIT");
    expect(response.headers.get("Retry-After")).toBe("60");
  });

  it("rejects invalid requests before calling AI", async () => {
    vi.stubEnv("AI_ENABLED", "true");

    const request = new Request(`${BASE_URL}/api/generate-reading`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        category: "general",
        cards: [],
      }),
    });

    const response = await readingHandler.fetch(request);

    expect(response.status).toBe(400);

    expect(enforceRateLimits).not.toHaveBeenCalled();

    expect(generateAIReading).not.toHaveBeenCalled();
  });

  it.each([
    "AI_INVALID_JSON",
    "AI_INVALID_SCHEMA",
    "AI_EMPTY_RESPONSE",
    "AI_RESPONSE_TOO_LARGE",
  ])("returns HTTP 502 for %s", async (code) => {
    vi.stubEnv("AI_ENABLED", "true");

    vi.mocked(generateAIReading).mockRejectedValue(
      new AIServiceError("The AI returned an invalid response.", {
        code,
        status: 502,
      }),
    );

    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.success).toBe(false);
    expect(body.error.code).toBe(code);
    expect(body).not.toHaveProperty("data");
  });

  // ========================================
  // Rate-limiting and security tests
  // ========================================

  it("rejects rate-limited requests before calling AI", async () => {
    vi.stubEnv("AI_ENABLED", "true");

    vi.mocked(enforceRateLimits).mockRejectedValueOnce(
      new AIServiceError("Daily reading limit reached.", {
        status: 429,
        code: "IP_DAILY_LIMIT",
        retryAfter: "3600",
      }),
    );

    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(429);
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("IP_DAILY_LIMIT");

    expect(response.headers.get("Retry-After")).toBe("3600");

    expect(enforceRateLimits).toHaveBeenCalledOnce();

    expect(generateAIReading).not.toHaveBeenCalled();
  });

  it("does not generate AI readings when Redis is unavailable", async () => {
    vi.stubEnv("AI_ENABLED", "true");

    vi.mocked(enforceRateLimits).mockRejectedValueOnce(
      new AIServiceError("AI protection is unavailable.", {
        status: 503,
        code: "RATE_LIMIT_UNAVAILABLE",
      }),
    );

    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("RATE_LIMIT_UNAVAILABLE");

    expect(enforceRateLimits).toHaveBeenCalledOnce();

    expect(generateAIReading).not.toHaveBeenCalled();
  });

  it("does not consume AI quota in mock mode", async () => {
    vi.stubEnv("AI_ENABLED", "false");

    const response = await readingHandler.fetch(createAIReadingRequest());

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.source).toBe("mock");

    expect(enforceRateLimits).not.toHaveBeenCalled();

    expect(generateAIReading).not.toHaveBeenCalled();
  });
});
