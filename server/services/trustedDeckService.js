import { readFileSync } from "node:fs";

import { AIServiceError } from "../errors/AIServiceError.js";

const DECK_SIZE = 78;

const deckUrl = new URL("../../src/data/tarotDeck.json", import.meta.url);

let cachedDeck = null;

export function createDeckIndex(data) {
  if (!Array.isArray(data?.cards) || data.cards.length !== DECK_SIZE) {
    throw new Error("Invalid trusted tarot deck.");
  }

  const index = new Map();

  for (const card of data.cards) {
    if (
      typeof card?.name_short !== "string" ||
      !card.name_short.trim() ||
      typeof card.name !== "string" ||
      !card.name.trim() ||
      typeof card.meaning_up !== "string" ||
      !card.meaning_up.trim() ||
      typeof card.meaning_rev !== "string" ||
      !card.meaning_rev.trim()
    ) {
      throw new Error("Invalid trusted tarot card.");
    }

    if (index.has(card.name_short)) {
      throw new Error("Duplicate trusted tarot card.");
    }

    index.set(
      card.name_short,
      Object.freeze({
        id: card.name_short,
        name: card.name,
        uprightMeaning: card.meaning_up,
        reversedMeaning: card.meaning_rev,
      }),
    );
  }

  return index;
}

export function getTrustedDeck() {
  if (cachedDeck) {
    return cachedDeck;
  }

  try {
    const raw = readFileSync(deckUrl, "utf8");

    // Remove a possible UTF-8 byte order mark.
    const data = JSON.parse(raw.replace(/^\uFEFF/, ""));

    cachedDeck = createDeckIndex(data);

    return cachedDeck;
  } catch (error) {
    throw new AIServiceError("The trusted tarot deck is unavailable.", {
      code: "TRUSTED_DECK_UNAVAILABLE",
      status: 503,
      cause: error,
    });
  }
}

export function resolveTrustedCards(cards, deck = getTrustedDeck()) {
  return cards.map((card) => {
    const trustedCard = deck.get(card.id);

    if (!trustedCard) {
      throw new AIServiceError("An unknown tarot card was supplied.", {
        code: "UNKNOWN_TAROT_CARD",
        status: 400,
      });
    }

    const isReversed = card.orientation === "reversed";

    return {
      id: trustedCard.id,
      name: trustedCard.name,
      position: card.position,
      orientation: card.orientation,

      meaning: isReversed
        ? trustedCard.reversedMeaning
        : trustedCard.uprightMeaning,
    };
  });
}
