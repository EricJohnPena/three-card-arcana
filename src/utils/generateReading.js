import { SPREAD_POSITIONS } from "../constants/tarot";

import { analyzeSpread } from "./analyzeSpread";
import { interpretCard } from "./interpretCard";

function getOrientationSummary(analysis) {
  const { reversedCount, uprightCount } = analysis;

  if (reversedCount === 3) {
    return (
      "All three cards are reversed, inviting you " +
      "to explore alternative perspectives on their meanings."
    );
  }

  if (reversedCount === 2) {
    return (
      "The presence of two reversed cards encourages " +
      "reflection on less obvious aspects of the situation."
    );
  }

  if (reversedCount === 1) {
    return (
      "The mixture of upright and reversed cards " +
      "invites you to consider different perspectives."
    );
  }

  if (uprightCount === 3) {
    return (
      "All three cards are upright, inviting direct " +
      "reflection on their individual themes."
    );
  }

  return "";
}

export function generateReading(cards) {
  if (!Array.isArray(cards) || cards.length !== SPREAD_POSITIONS.length) {
    return null;
  }

  const hasInvalidCard = cards.some(
    (card) =>
      !card ||
      typeof card.id !== "string" ||
      !card.id.trim() ||
      typeof card.name !== "string" ||
      !card.name.trim() ||
      typeof card.isReversed !== "boolean",
  );

  if (hasInvalidCard) {
    return null;
  }

  const uniqueIds = new Set(cards.map((card) => card.id));

  if (uniqueIds.size !== cards.length) {
    return null;
  }

  const analysis = analyzeSpread(cards);

  const interpretations = cards.map((card, index) =>
    interpretCard(card, SPREAD_POSITIONS[index]),
  );

  const [past, present, future] = interpretations;

  const narrative = [
    `Your reading begins with ${past.cardName},`,
    `moves through ${present.cardName},`,
    `and concludes with ${future.cardName}.`,
    "Consider how the themes of your past",
    "connect with your present choices",
    "and the possibilities you are exploring.",
    analysis.theme.description,
    getOrientationSummary(analysis),
  ].join(" ");

  return {
    title: analysis.theme.title,
    theme: analysis.theme.theme,
    interpretations,
    narrative,
    guidance: analysis.theme.guidance,
    analysis,
  };
}
