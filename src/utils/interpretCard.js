import {
  POSITION_CONTEXTS,
  ORIENTATION_CONTEXTS,
} from "../constants/interpretations";

export function interpretCard(card, position) {
  const positionContext = POSITION_CONTEXTS[position];

  if (!positionContext) {
    throw new Error(`Invalid reading position: ${position}`);
  }

  const orientation = card.isReversed ? "reversed" : "upright";

  const meaning =
    typeof card.meaning === "string" && card.meaning.trim()
      ? card.meaning.trim()
      : "No card meaning is currently available.";

  const interpretation = [
    `${card.name} appears in your ${position.toLowerCase()} position.`,
    `Its ${orientation} meaning is: ${meaning}`,
    positionContext.context,
    ORIENTATION_CONTEXTS[orientation],
  ].join(" ");

  return {
    cardId: card.id,
    cardName: card.name,
    position,
    heading: positionContext.heading,
    orientation,
    meaning,
    interpretation,
  };
}
