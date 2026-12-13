import TarotCard from "./TarotCard";
import TarotCardBack from "./TarotCardBack";
import { READING_POSITIONS } from "../constants/tarot";

function TarotSpread({ cards = [], readingVersion = 0 }) {
  return (
    <section
      aria-label="Three-card tarot spread"
      className="
        mx-auto mb-10 grid max-w-5xl
        grid-cols-1 gap-6
        md:grid-cols-3
      "
    >
      {READING_POSITIONS.map((position, index) => {
        const card = cards[index];

        return (
          <div
            key={position}
            className="flex min-w-0 flex-col items-center gap-4"
          >
            {card ? (
              <div
                key={`${readingVersion}-${card.id}`}
                className="tarot-card-reveal w-full"
                style={{
                  "--reveal-delay": `${index * 1000}ms`,
                }}
              >
                <TarotCard card={card} position={position} />
              </div>
            ) : (
              <TarotCardBack position={position} />
            )}
          </div>
        );
      })}
    </section>
  );
}

export default TarotSpread;
