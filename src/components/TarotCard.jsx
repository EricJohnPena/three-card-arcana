import TarotCardImage from "./TarotCardImage";

function TarotCard({ card, position }) {
  const { name, meaning, orientation } = card;

  const isReversed = orientation === "reversed";

  return (
    <article
      className="
        flex w-full flex-col items-center gap-4
        rounded-2xl border border-arcane-border
        bg-arcana p-6 text-center shadow-card
        transition-colors duration-300
        hover:border-gold/50
        motion-reduce:transition-none
      "
    >
      <h2 className="text-xs font-medium uppercase tracking-widest text-muted">
        {position}
      </h2>

      <TarotCardImage card={card} />

      <h3 className="font-display text-xl font-semibold text-gold">{name}</h3>

      <span
        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
          isReversed
            ? "border-purple-400/30 bg-purple-400/10 text-purple-300"
            : "border-gold/30 bg-gold/10 text-gold"
        }`}
      >
        {isReversed ? "Reversed" : "Upright"}
      </span>

      <p className="text-sm leading-relaxed text-muted">{meaning}</p>
    </article>
  );
}

export default TarotCard;
