import { generateReading } from "../utils/generateReading";

function ReadingHistoryItem({ entry, onRestore, onDelete }) {
  const reading = generateReading(entry.cards);

  if (!reading) {
    return null;
  }

  const formattedDate = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(entry.createdAt));

  return (
    <article
      className="
        rounded-xl border border-gold/15
        bg-white/5 p-5
        transition-colors hover:border-gold/30
      "
    >
      <time dateTime={entry.createdAt} className="text-xs text-muted">
        {formattedDate}
      </time>

      <h3 className="mt-2 text-lg text-gold">{reading.title}</h3>

      <p className="mt-2 text-xs text-muted">{reading.theme}</p>

      <ul className="my-4 space-y-2">
        {reading.interpretations.map((item) => (
          <li key={item.cardId} className="flex flex-wrap gap-x-2 text-sm">
            <span className="text-muted">{item.position}:</span>

            <span>{item.cardName}</span>

            <span className="text-xs text-muted">({item.orientation})</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onRestore(entry.id)}
          className="
            rounded-lg border border-gold/30
            px-4 py-2 text-sm text-gold
            hover:bg-gold/10
            focus-visible:outline-2
            focus-visible:outline-gold
          "
        >
          View Reading
        </button>

        <button
          type="button"
          onClick={() => onDelete(entry.id)}
          aria-label={`Delete reading from ${formattedDate}`}
          className="
            rounded-lg px-4 py-2
            text-sm text-muted
            hover:bg-red-500/10
            hover:text-red-400
            focus-visible:outline-2
            focus-visible:outline-gold
          "
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default ReadingHistoryItem;
