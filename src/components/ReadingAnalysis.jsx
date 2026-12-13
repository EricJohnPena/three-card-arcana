const SUIT_LABELS = {
  wands: "Wands",
  cups: "Cups",
  swords: "Swords",
  pentacles: "Pentacles",
};

function ReadingAnalysis({ analysis }) {
  const categories = [
    {
      label: "Major Arcana",
      count: analysis.majorCount,
    },

    ...Object.entries(analysis.suits).map(([suit, count]) => ({
      label: SUIT_LABELS[suit],
      count,
    })),

    {
      label: "Unclassified",
      count: analysis.unknownCount,
    },
  ];

  return (
    <section
      aria-label="Reading analysis"
      className="
        rounded-xl border border-gold/15
        bg-white/5 p-5
      "
    >
      <h3 className="mb-5 text-lg text-gold">Spread Analysis</h3>

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted">Major Arcana</p>

          <p className="text-2xl text-gold">{analysis.majorCount}</p>
        </div>

        <div>
          <p className="text-xs text-muted">Minor Arcana</p>

          <p className="text-2xl text-gold">{analysis.minorCount}</p>
        </div>

        <div>
          <p className="text-xs text-muted">Upright</p>

          <p className="text-2xl text-gold">{analysis.uprightCount}</p>
        </div>

        <div>
          <p className="text-xs text-muted">Reversed</p>

          <p className="text-2xl text-gold">{analysis.reversedCount}</p>
        </div>
      </div>

      <div className="space-y-3">
        {categories
          .filter((category) => category.count > 0)
          .map(({ label, count }) => (
            <div key={label}>
              <div className="mb-1 flex justify-between">
                <span className="text-xs text-muted">{label}</span>

                <span className="text-xs text-gold">
                  {count} / {analysis.totalCards}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="
                  h-2 overflow-hidden
                  rounded-full bg-white/10
                "
              >
                <div
                  className="h-full rounded-full bg-gold"
                  style={{
                    width: `${(count / analysis.totalCards) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}

export default ReadingAnalysis;
