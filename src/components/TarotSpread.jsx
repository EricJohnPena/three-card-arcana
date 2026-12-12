import TarotCard from "./TarotCard";
import { READING_POSITIONS } from "../constants/tarot";

function TarotSpread({ cards }) {
  if (cards.length === 0) {
    return (
      <div className="mx-auto mb-10 max-w-xl rounded-2xl border border-arcane-border bg-arcana px-6 py-12 text-center">
        <span aria-hidden="true" className="mb-4 block text-4xl text-gold">
          ✧
        </span>

        <h2 className="text-xl font-semibold text-gold">Your reading awaits</h2>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Draw three cards to begin your reading.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Your tarot reading"
      className="mx-auto mb-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3"
    >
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
