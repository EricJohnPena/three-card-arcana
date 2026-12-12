import {
  CARD_ORIENTATIONS,
  REVERSED_CARD_PROBABILITY,
} from "../constants/tarot";

export function getCardOrientation(
  reversedProbability = REVERSED_CARD_PROBABILITY,
  random = Math.random,
) {
  if (
    !Number.isFinite(reversedProbability) ||
    reversedProbability < 0 ||
    reversedProbability > 1
  ) {
    throw new RangeError("Reversed probability must be between 0 and 1.");
  }

  return random() < reversedProbability
    ? CARD_ORIENTATIONS.REVERSED
    : CARD_ORIENTATIONS.UPRIGHT;
}
