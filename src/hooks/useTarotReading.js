import { useEffect, useState } from "react";

import { getTarotCards } from "../services/tarotService";
import { drawTarotCards } from "../utils/drawTarotCards";
import { TAROT_DECK_SIZE, READING_CARD_COUNT } from "../constants/tarot";

import { generateReading } from "../utils/generateReading";

export function useTarotReading() {
  const [deck, setDeck] = useState([]);
  const [drawnCards, setDrawnCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [readingVersion, setReadingVersion] = useState(0);
  const reading = generateReading(drawnCards);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDeck() {
      try {
        const cards = await getTarotCards({
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setDeck(cards);
          setError(null);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Unable to load tarot deck:", error);

          setError("Unable to load the tarot deck. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadDeck();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  const hasReading = drawnCards.length === READING_CARD_COUNT;

  const canDraw = !isLoading && !error && deck.length === TAROT_DECK_SIZE;

  function drawCards() {
    if (!canDraw) {
      return;
    }

    const reading = drawTarotCards(deck);

    setDrawnCards(reading);

    setReadingVersion((previous) => previous + 1);
  }

  function resetReading() {
    setDrawnCards([]);
  }

  function retryLoading() {
    setDeck([]);
    setDrawnCards([]);
    setError(null);
    setIsLoading(true);

    setRetryCount((previous) => previous + 1);
  }

  return {
    deck,
    deckSize: deck.length,
    drawnCards,
    hasReading,
    isLoading,
    error,
    canDraw,
    drawCards,
    resetReading,
    retryLoading,
    readingVersion,
    reading,
  };
}
