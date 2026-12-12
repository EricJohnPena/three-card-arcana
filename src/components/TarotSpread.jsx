import TarotCard from "./TarotCard";
import TarotCardBack from "./TarotCardBack";
import { READING_POSITIONS } from "../constants/tarot";

function TarotSpread({ cards = [] }) {
  const hasReading = cards.length > 0;

  if (!hasReading) {
    return (
      <div className="mx-auto mb-10 grid max-w-2xl grid-cols-3 gap-3 sm:gap-6">
        {READING_POSITIONS.map((position) => (
          <TarotCardBack key={position} position={position} />
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto mb-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
      {cards.map((card, index) => (
        <TarotCard
          key={card.id}
          name={card.name}
          position={READING_POSITIONS[index]}
          meaning={card.meaning}
          orientation={card.orientation}
        />
      ))}
    </div>
  );
}

export default TarotSpread;
