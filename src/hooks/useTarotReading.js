import { useEffect, useState } from "react";

import { loadTarotDeck } from "../services/deckService";
import { drawTarotCards } from "../utils/drawTarotCards";
import { TAROT_DECK_SIZE, READING_CARD_COUNT } from "../constants/tarot";
import { generateReading } from "../utils/generateReading";

import { useTarotContext } from "./useTarotContext";
import { TAROT_ACTIONS } from "../reducers/tarotReducer";
import { createHistoryEntry } from "../utils/createHistoryEntry";

import { useToast } from "./useToast";

export function useTarotReading() {
  // Local deck-loading state
  const [deck, setDeck] = useState([]);
  const [deckSource, setDeckSource] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const { showToast } = useToast();

  // Global reading state
  const { state, dispatch } = useTarotContext();

  const { drawnCards, readingVersion, preferences } = state;

  // Derived values
  const reading = generateReading(drawnCards);

  const hasReading = drawnCards.length === READING_CARD_COUNT;

  const canDraw = !isLoading && !error && deck.length === TAROT_DECK_SIZE;

  // Load tarot deck
  useEffect(() => {
    const controller = new AbortController();

    async function loadDeck() {
      try {
        const result = await loadTarotDeck({
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setDeck(result.cards);
          setDeckSource(result.source);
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

  // Draw a new tarot reading
  function drawCards() {
    if (!canDraw) {
      return;
    }

    const selectedCards = drawTarotCards(deck, {
      allowReversed: preferences.allowReversed,
    });

    // Validate the selected cards
    if (!generateReading(selectedCards)) {
      return;
    }

    // Create a history entry
    const entry = createHistoryEntry(selectedCards);

    // Update global reading state
    dispatch({
      type: TAROT_ACTIONS.DRAW_READING,
      payload: entry,
    });

    showToast({
      type: "success",
      title: "Your reading is ready",
      message: "Discover what your three cards reveal.",
    });
  }

  // Reset the active reading
  function resetReading() {
    dispatch({
      type: TAROT_ACTIONS.RESET_READING,
    });

    showToast({
      type: "info",
      title: "Reading reset",
      message: "You can begin a new reading.",
    });
  }

  // Retry loading the tarot deck
  function retryLoading() {
    setDeck([]);
    setDeckSource(null);
    resetReading();
    setError(null);
    setIsLoading(true);

    setRetryCount((previous) => previous + 1);
  }

  return {
    deck,
    deckSize: deck.length,
    deckSource,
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
