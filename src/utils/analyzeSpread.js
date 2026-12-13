import {
  SUIT_THEMES,
  MAJOR_ARCANA_THEME,
  BALANCED_THEME,
} from "../constants/interpretations";

const SUIT_PREFIXES = {
  wa: "wands",
  cu: "cups",
  sw: "swords",
  pe: "pentacles",
};

export function getCardCategory(card) {
  const id = String(card.id ?? "").toLowerCase();

  if (id.startsWith("ar")) {
    return "major";
  }

  const prefix = id.slice(0, 2);

  return SUIT_PREFIXES[prefix] ?? "unknown";
}

export function analyzeSpread(cards) {
  const analysis = {
    totalCards: cards.length,
    majorCount: 0,
    minorCount: 0,
    unknownCount: 0,
    uprightCount: 0,
    reversedCount: 0,

    suits: {
      wands: 0,
      cups: 0,
      swords: 0,
      pentacles: 0,
    },
  };

  for (const card of cards) {
    const category = getCardCategory(card);

    if (category === "major") {
      analysis.majorCount += 1;
    } else if (category === "unknown") {
      analysis.unknownCount += 1;
    } else {
      analysis.minorCount += 1;
      analysis.suits[category] += 1;
    }

    if (card.isReversed) {
      analysis.reversedCount += 1;
    } else {
      analysis.uprightCount += 1;
    }
  }

  const dominantSuit =
    Object.keys(analysis.suits).find((suit) => analysis.suits[suit] >= 2) ??
    null;

  let theme = BALANCED_THEME;

  if (analysis.majorCount >= 2) {
    theme = MAJOR_ARCANA_THEME;
  } else if (dominantSuit) {
    theme = SUIT_THEMES[dominantSuit];
  }

  return {
    ...analysis,
    dominantSuit,
    theme,
  };
}
