import { z } from "zod";

import { AI_READING_LIMITS } from "../constants/prompt.js";

export const aiReadingSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(AI_READING_LIMITS.title.min)
      .max(AI_READING_LIMITS.title.max),

    summary: z
      .string()
      .trim()
      .min(AI_READING_LIMITS.summary.min)
      .max(AI_READING_LIMITS.summary.max),

    guidance: z
      .string()
      .trim()
      .min(AI_READING_LIMITS.guidance.min)
      .max(AI_READING_LIMITS.guidance.max),

    reflectionQuestion: z
      .string()
      .trim()
      .min(AI_READING_LIMITS.reflectionQuestion.min)
      .max(AI_READING_LIMITS.reflectionQuestion.max),
  })
  .strict();
