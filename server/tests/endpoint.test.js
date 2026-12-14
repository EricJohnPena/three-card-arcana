// @vitest-environment node

import { describe, it, expect } from "vitest";

import healthHandler from "../../api/health.js";
import readingHandler from "../../api/generate-reading.js";

const BASE_URL = "http://localhost:3000";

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
    const request = new Request(`${BASE_URL}/api/health`, { method: "POST" });

    const response = await healthHandler.fetch(request);

    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("GET");
  });
});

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
  });

  it("returns a mock reading for valid data", async () => {
    const request = new Request(`${BASE_URL}/api/generate-reading`, {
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

    const response = await readingHandler.fetch(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.source).toBe("mock");
    expect(body.data.summary).toContain("The Fool");
    expect(body.data.summary).toContain("The Tower");
    expect(body.data.summary).toContain("The Star");
  });
});
