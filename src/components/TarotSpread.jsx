import TarotCard from "./TarotCard";
import TarotCardBack from "./TarotCardBack";
import { READING_POSITIONS } from "../constants/tarot";

function TarotSpread({ cards = [], readingVersion = 0 }) {
  // Display a single card back when no reading exists.
  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-6">
        <div className="w-full max-w-[200px] sm:max-w-[240px]">
          <TarotCardBack />
        </div>

        <div className="max-w-sm space-y-2 text-center">
          <p className="font-display text-lg text-gold">Your deck awaits</p>

          <p className="text-sm leading-relaxed text-muted">
            Draw three cards to discover the story connecting your past,
            present, and future.
          </p>
        </div>
      </div>
    );
  }

  // Display the three-card spread when a reading exists.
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
