import { z } from "zod";

import { AI_READING_CATEGORIES } from "../constants/ai";

const categoryValues = AI_READING_CATEGORIES.map((category) => category.value);

export const aiReadingResponseSchema = z.object({
  success: z.literal(true),

  data: z.object({
    title: z.string().trim().min(1).max(100),

    summary: z.string().trim().min(1).max(2500),

    guidance: z.string().trim().min(1).max(800),

    reflectionQuestion: z.string().trim().min(1).max(300),

    category: z.enum(categoryValues),

    source: z.enum(["ai", "mock"]),
  }),
});

export const aiReadingErrorResponseSchema = z.object({
  success: z.literal(false),

  error: z.object({
    code: z.string().min(1),

    message: z.string().min(1),
  }),
});
