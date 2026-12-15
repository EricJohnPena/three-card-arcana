// @vitest-environment node

import { describe, it, expect } from "vitest";

import { parseAIReading } from "../utils/parseAIReading.js";

import { AIServiceError } from "../errors/AIServiceError.js";

const validReading = {
  title: "A Journey Toward Renewal",

  summary:
    "The Fool encourages openness to new experiences. " +
    "The Tower invites reflection on change, while " +
    "The Star symbolizes renewed hope and clarity.",

  guidance: "Consider a small change that supports your values.",

  reflectionQuestion: "What familiar pattern could you reconsider?",
};

describe("parseAIReading", () => {
  it("parses a valid JSON reading", () => {
    const result = parseAIReading(JSON.stringify(validReading));

    expect(result).toEqual(validReading);
  });

  it("handles surrounding whitespace", () => {
    const result = parseAIReading(`  ${JSON.stringify(validReading)}  `);

    expect(result).toEqual(validReading);
  });

  it.each(["", "   ", null, undefined, 123])(
    "rejects invalid content: %s",
    (content) => {
      expect(() => parseAIReading(content)).toThrow(
        expect.objectContaining({
          code: "AI_EMPTY_RESPONSE",
          status: 502,
        }),
      );
    },
  );

  it("rejects malformed JSON", () => {
    expect(() => parseAIReading('{"title":')).toThrow(
      expect.objectContaining({
        code: "AI_INVALID_JSON",
        status: 502,
      }),
    );
  });

  it("rejects Markdown-wrapped JSON", () => {
    const content = "```json\n" + JSON.stringify(validReading) + "\n```";

    expect(() => parseAIReading(content)).toThrow(
      expect.objectContaining({
        code: "AI_INVALID_JSON",
      }),
    );
  });

  it("rejects missing reading fields", () => {
    expect(() =>
      parseAIReading(
        JSON.stringify({
          title: "Renewal",
        }),
      ),
    ).toThrow(
      expect.objectContaining({
        code: "AI_INVALID_SCHEMA",
        status: 502,
      }),
    );
  });

  it("rejects incorrect field types", () => {
    expect(() =>
      parseAIReading(
        JSON.stringify({
          ...validReading,
          guidance: [],
        }),
      ),
    ).toThrow(
      expect.objectContaining({
        code: "AI_INVALID_SCHEMA",
      }),
    );
  });

  it("rejects unexpected properties", () => {
    expect(() =>
      parseAIReading(
        JSON.stringify({
          ...validReading,
          model: "untrusted-model",
        }),
      ),
    ).toThrow(
      expect.objectContaining({
        code: "AI_INVALID_SCHEMA",
      }),
    );
  });

  it("rejects oversized raw responses", () => {
    expect(() => parseAIReading("a".repeat(16001))).toThrow(
      expect.objectContaining({
        code: "AI_RESPONSE_TOO_LARGE",
        status: 502,
      }),
    );
  });

  it("preserves paragraph breaks", () => {
    const reading = {
      ...validReading,

      summary: validReading.summary + "\n\nConsider these themes together.",
    };

    expect(parseAIReading(JSON.stringify(reading)).summary).toBe(
      reading.summary,
    );
  });

  it("throws the application-specific error type", () => {
    expect(() => parseAIReading("invalid JSON")).toThrow(AIServiceError);
  });
});
