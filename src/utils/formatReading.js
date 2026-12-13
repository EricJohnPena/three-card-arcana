import { APP_NAME } from "../constants/tarot";

export function formatReading(reading) {
  if (!reading) {
    return "";
  }

  const lines = [APP_NAME, "", reading.title, ""];

  if (reading.theme) {
    lines.push(`Theme: ${reading.theme}`, "");
  }

  for (const item of reading.interpretations ?? []) {
    lines.push(`${item.position}: ${item.cardName} (${item.orientation})`);

    if (item.interpretation) {
      lines.push(item.interpretation);
    }

    lines.push("");
  }

  if (typeof reading.summary === "string") {
    lines.push("Overall Interpretation", reading.summary, "");
  }

  if (typeof reading.guidance === "string") {
    lines.push("Guidance", reading.guidance, "");
  }

  lines.push("For entertainment and personal reflection only.");

  return lines.join("\n").trim();
}
