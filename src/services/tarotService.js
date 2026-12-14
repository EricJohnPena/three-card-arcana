import {
  TAROT_API_URL,
  TAROT_DECK_SIZE,
  API_TIMEOUT_MS,
} from "../constants/tarot";

import { normalizeCard } from "../utils/normalizeCards";

function isValidCard(card) {
  return (
    card !== null &&
    typeof card === "object" &&
    typeof card.name_short === "string" &&
    card.name_short.length > 0 &&
    typeof card.name === "string" &&
    typeof card.meaning_up === "string" &&
    typeof card.meaning_rev === "string"
  );
}

export function parseTarotDeck(data) {
  if (!Array.isArray(data?.cards)) {
    throw new Error("Invalid tarot deck structure.");
  }

  if (data.cards.length !== TAROT_DECK_SIZE) {
    throw new Error("The tarot deck is incomplete.");
  }

  if (!data.cards.every(isValidCard)) {
    throw new Error("Invalid tarot card data.");
  }

  const cards = data.cards.map(normalizeCard);

  const uniqueIds = new Set(cards.map((card) => card.id));

  if (uniqueIds.size !== TAROT_DECK_SIZE) {
    throw new Error("Duplicate tarot cards detected.");
  }

  return cards;
}

export async function getTarotCards({ signal } = {}) {
  const controller = new AbortController();

  const abortRequest = () => controller.abort();

  if (signal?.aborted) {
    controller.abort();
  }

  signal?.addEventListener("abort", abortRequest, {
    once: true,
  });

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, API_TIMEOUT_MS);

  try {
    const response = await fetch(`${TAROT_API_URL}/cards`, {
      method: "GET",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Tarot API returned HTTP ${response.status}.`);
    }

    const data = await response.json();

    return parseTarotDeck(data);
  } catch (error) {
    if (error.name === "AbortError" && !signal?.aborted) {
      throw new Error("The tarot API request timed out.", { cause: error });
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);

    signal?.removeEventListener("abort", abortRequest);
  }
}
