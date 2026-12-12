import {
  READING_CARD_COUNT,
  SPREAD_POSITIONS,
  CARD_ORIENTATIONS,
  REVERSED_CARD_PROBABILITY,
} from "../constants/tarot";

import { shuffleDeck } from "./shuffle";
import { getCardOrientation } from "./getCardOrientation";

export function drawTarotCards(
  deck,
  {
    reversedProbability = REVERSED_CARD_PROBABILITY,
    random = Math.random,
  } = {},
) {
  if (!Array.isArray(deck)) {
    throw new TypeError("The tarot deck must be an array.");
  }

  if (deck.length < READING_CARD_COUNT) {
    throw new Error("There are not enough cards to create a reading.");
  }

  const uniqueIds = new Set(deck.map((card) => card.id));

  if (uniqueIds.size !== deck.length) {
    throw new Error("The tarot deck contains duplicate cards.");
  }

  const shuffledDeck = shuffleDeck(deck, random);

  const selectedCards = shuffledDeck.slice(0, READING_CARD_COUNT);

  return selectedCards.map((card, index) => {
    const orientation = getCardOrientation(reversedProbability, random);

    const isReversed = orientation === CARD_ORIENTATIONS.REVERSED;

    return {
      ...card,
      position: SPREAD_POSITIONS[index],
      orientation,
      isReversed,
      meaning: isReversed ? card.reversedMeaning : card.uprightMeaning,
    };
  });
}
