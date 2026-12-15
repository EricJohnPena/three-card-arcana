// @vitest-environment node

import { describe, it, expect } from "vitest";

import { readJsonBody } from "../utils/readJsonBody.js";

function createRequest(body, headers = {}) {
  return new Request("http://localhost:3000/api/generate-reading", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body,
  });
}

describe("readJsonBody", () => {
  it("parses valid JSON", async () => {
    const request = createRequest(JSON.stringify({ category: "general" }));

    await expect(readJsonBody(request)).resolves.toEqual({
      category: "general",
    });
  });

  it("rejects malformed JSON", async () => {
    await expect(readJsonBody(createRequest("{invalid"))).rejects.toMatchObject(
      {
        status: 400,
        code: "INVALID_JSON",
      },
    );
  });

  it("rejects oversized declared payloads", async () => {
    await expect(
      readJsonBody(
        createRequest("{}", {
          "Content-Length": "100",
        }),
        20,
      ),
    ).rejects.toMatchObject({
      status: 413,
      code: "PAYLOAD_TOO_LARGE",
    });
  });

  it("rejects oversized actual payloads", async () => {
    await expect(
      readJsonBody(
        createRequest(
          JSON.stringify({
            question: "a".repeat(100),
          }),
        ),
        20,
      ),
    ).rejects.toMatchObject({
      status: 413,
      code: "PAYLOAD_TOO_LARGE",
    });
  });

  it("measures bytes instead of characters", async () => {
    const body = JSON.stringify({
      question: "🌙",
    });

    await expect(
      readJsonBody(createRequest(body), body.length),
    ).rejects.toMatchObject({
      status: 413,
      code: "PAYLOAD_TOO_LARGE",
    });
  });

  it("rejects empty request bodies", async () => {
    await expect(readJsonBody(createRequest(null))).rejects.toMatchObject({
      status: 400,
      code: "INVALID_JSON",
    });
  });
});
