import TarotCard from "./TarotCard";
import { READING_POSITIONS } from "../constants/tarot";

function TarotSpread({ cards }) {
  if (cards.length === 0) {
    return <p>Draw Three cards to begin your reading.</p>;
  }

  return (
    <section className="tarot-spread">
      {cards.map((card, index) => (
        <TarotCard
          key={card.id}
          name={card.name}
          position={READING_POSITIONS[index]}
          meaning={card.meaning}
        />
      ))}
    </section>
  );
}

export default TarotSpread;
