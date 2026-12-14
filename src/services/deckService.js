import { getTarotCards, parseTarotDeck } from "./tarotService";

export async function loadTarotDeck({ signal } = {}) {
  try {
    const cards = await getTarotCards({
      signal,
    });

    return {
      cards,
      source: "api",
    };
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }

    console.warn("Tarot API unavailable. Using local deck.", error);

    const { default: localDeck } = await import("../data/tarotDeck.json");

    if (signal?.aborted) {
      throw new DOMException("Request aborted", "AbortError");
    }

    return {
      cards: parseTarotDeck(localDeck),
      source: "local",
    };
  }
}
