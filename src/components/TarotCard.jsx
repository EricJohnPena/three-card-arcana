function TarotCard({ name, position, meaning }) {
  return (
    <article
      className="
        flex flex-col items-center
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

      <span aria-hidden="true" className="my-6 text-4xl text-gold">
        ✧
      </span>

      <h3 className="font-display text-xl font-semibold text-gold">{name}</h3>

      <p className="mt-4 text-sm leading-relaxed text-muted">{meaning}</p>
    </article>
  );
}

export default TarotCard;
