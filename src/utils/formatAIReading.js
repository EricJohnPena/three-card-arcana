import { APP_NAME } from "../constants/tarot";

import { getAIReadingCategory } from "../constants/ai";

export function formatAIReading(reading, cards = []) {
  if (!reading) {
    return "";
  }

  const category = getAIReadingCategory(reading.category);

  const sourceLabel =
    reading.source === "ai"
      ? "AI-generated interpretation"
      : "Demo interpretation";

  const cardLines = cards.map((card) => {
    const orientation = card.isReversed ? "Reversed" : "Upright";

    return `${card.position}: ${card.name} ` + `(${orientation})`;
  });

  return [
    APP_NAME,
    sourceLabel,
    "",
    reading.title,
    `Focus: ${category?.label ?? "General"}`,
    "",
    ...(cardLines.length ? ["Your spread", ...cardLines, ""] : []),
    "Interpretation",
    reading.summary,
    "",
    "Guidance",
    reading.guidance,
    "",
    "Reflection question",
    reading.reflectionQuestion,
    "",
    "For entertainment and personal reflection.",
    "AI-generated content may contain inaccuracies.",
  ].join("\n");
}
