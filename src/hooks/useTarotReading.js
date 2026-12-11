import { useState } from "react";
import { CARDS_PER_READING } from "../constants/tarot";
import { getTarotCards } from "../services/tarotService";
import { shuffleArray } from "../utils/shuffle";

export function useTarotReading() {
  const [drawnCards, setDrawnCards] = useState([]);

  const hasReading = drawnCards.length > 0;

  function drawCards() {
    const deck = getTarotCards();

    const shuffledCards = shuffleArray(deck);

    const selectedCards = shuffledCards.slice(0, CARDS_PER_READING);

    setDrawnCards(selectedCards);
  }

  function resetReading() {
    setDrawnCards([]);
  }

  return {
    drawnCards,
    hasReading,
    drawCards,
    resetReading,
  };
}
