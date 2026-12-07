import Header from "./components/Header";
import TarotCard from "./components/TarotCard";
import { tarotCards } from "./data/tarotCard";
import { useState, useEffect } from "react";
import "./App.css";

const positions = ["Past", "Present", "Future"];

function App() {
  const [drawnCards, setDrawnCards] = useState([]);
  useEffect(() => {
    document.title =
      drawnCards.length > 0
        ? "Your Reading | Three-Card Arcana"
        : "Three-Card Arcana";
  }, [drawnCards.length]);

  function drawCards() {
    const shuffledCards = [...tarotCards];

    for (let i = shuffledCards.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      const temporaryCard = shuffledCards[i];

      shuffledCards[i] = shuffledCards[randomIndex];
      shuffledCards[randomIndex] = temporaryCard;
    }

    setDrawnCards(shuffledCards.slice(0, 3));
  }

  function resetReading() {
    setDrawnCards([]);
  }

  return (
    <main>
      <Header />

      {drawnCards.length === 0 ? (
        <p>Draw three cards to begin your reading.</p>
      ) : (
        <section className="tarot-spread">
          {drawnCards.map((card, index) => (
            <TarotCard
              key={card.id}
              name={card.name}
              position={positions[index]}
              meaning={card.meaning}
            />
          ))}
        </section>
      )}

      <button onClick={drawCards}>
        {drawnCards.length === 0 ? "Draw Your Cards" : "Draw Again"}
      </button>

      <button onClick={resetReading} disabled={drawnCards.length === 0}>
        Reset Reading
      </button>
    </main>
  );
}

export default App;
