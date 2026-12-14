// @vitest-environment node

import { describe, it, expect } from "vitest";

import { aiReadingSchema } from "../schemas/aiReadingSchema.js";

import { AI_READING_LIMITS } from "../constants/prompt.js";

const validReading = {
  title: "A Journey Toward Renewal",

  summary:
    "The Fool encourages openness to new experiences. " +
    "The Tower invites reflection on change, while " +
    "The Star symbolizes renewed hope and clarity.",

  guidance: "Consider a small change that supports your values.",

  reflectionQuestion: "What familiar pattern could you reconsider?",
};

describe("aiReadingSchema", () => {
  it("accepts a valid reading", () => {
    const result = aiReadingSchema.safeParse(validReading);

    expect(result.success).toBe(true);
  });

  it.each(["title", "summary", "guidance", "reflectionQuestion"])(
    "rejects a missing %s",
    (field) => {
      const reading = { ...validReading };

      delete reading[field];

      expect(aiReadingSchema.safeParse(reading).success).toBe(false);
    },
  );

  it("rejects non-string properties", () => {
    const result = aiReadingSchema.safeParse({
      ...validReading,
      title: 123,
    });

    expect(result.success).toBe(false);
  });

  it("rejects whitespace-only values", () => {
    const result = aiReadingSchema.safeParse({
      ...validReading,
      title: "    ",
    });

    expect(result.success).toBe(false);
  });

  it.each(Object.keys(AI_READING_LIMITS))(
    "rejects an excessively long %s",
    (field) => {
      const result = aiReadingSchema.safeParse({
        ...validReading,

        [field]: "a".repeat(AI_READING_LIMITS[field].max + 1),
      });

      expect(result.success).toBe(false);
    },
  );

  it("rejects a summary that is too short", () => {
    const result = aiReadingSchema.safeParse({
      ...validReading,
      summary: "Too short.",
    });

    expect(result.success).toBe(false);
  });

  it("rejects unexpected properties", () => {
    const result = aiReadingSchema.safeParse({
      ...validReading,
      source: "ai",
    });

    expect(result.success).toBe(false);
  });

  it("trims surrounding whitespace", () => {
    const result = aiReadingSchema.parse({
      ...validReading,
      title: "  A Journey Toward Renewal  ",
    });

    expect(result.title).toBe("A Journey Toward Renewal");
  });

  it("rejects arrays", () => {
    expect(aiReadingSchema.safeParse([validReading]).success).toBe(false);
  });

  it("rejects null", () => {
    expect(aiReadingSchema.safeParse(null).success).toBe(false);
  });
});
