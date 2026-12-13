import ReadingAnalysis from "./ReadingAnalysis";
import ReadingActions from "./ReadingActions";

function ReadingResult({ reading }) {
  if (!reading) {
    return null;
  }

  const { title, theme, interpretations, narrative, guidance, analysis } =
    reading;

  return (
    <section
      aria-labelledby="reading-result-title"
      className="
        animate-arcana-slide
        mx-auto mt-12 max-w-5xl
        rounded-2xl border border-gold/20
        bg-white/5 p-6 text-left
        sm:p-8
      "
    >
      <header className="mb-8 text-center">
        <p
          className="
            mb-3 text-xs uppercase
            tracking-widest text-gold
          "
        >
          ✧ Your Personal Reading ✧
        </p>

        <h2
          id="reading-result-title"
          className="
            text-2xl font-semibold
            text-gold sm:text-3xl
          "
        >
          {title}
        </h2>

        <p className="mt-3 text-sm text-muted">Dominant theme: {theme}</p>
      </header>

      <div
        className="
          grid gap-8
          lg:grid-cols-[2fr_1fr]
        "
      >
        <div className="min-w-0 space-y-8">
          {interpretations.map((item) => (
            <article
              key={item.cardId}
              className="
                border-b border-gold/10
                pb-6
              "
            >
              <h3
                className="
  mb-4 font-display
  text-xl font-semibold
  text-gold
"
              >
                {item.heading}
              </h3>

              <p
                className="
                  mb-3 text-xs uppercase
                  tracking-wide text-muted
                "
              >
                {item.cardName} · {item.orientation}
              </p>

              <p
                className="
  max-w-prose
  text-sm leading-relaxed
  text-moonlight/85
  sm:text-base
"
              >
                {item.interpretation}
              </p>
            </article>
          ))}

          <article>
            <h3 className="mb-3 text-xl text-gold">The Bigger Picture</h3>

            <p
              className="
  max-w-prose
  text-sm leading-relaxed
  text-moonlight/85
  sm:text-base
"
            >
              {narrative}
            </p>
          </article>
        </div>

        <aside className="space-y-6">
          <ReadingAnalysis analysis={analysis} />

          <section
            className="
              rounded-xl border border-gold/20
              bg-gold/5 p-5
            "
          >
            <h3 className="mb-3 text-lg text-gold">✧ Guidance for You</h3>

            <p className="text-sm leading-7 text-muted">{guidance}</p>
          </section>
        </aside>
      </div>

      {/* Reading actions */}
      <ReadingActions reading={reading} />

      <footer
        className="
          mt-8 border-t border-gold/10
          pt-5 text-center
        "
      >
        <p className="text-xs leading-relaxed text-muted">
          This tarot reading is intended for entertainment and personal
          reflection. It does not predict future events or replace professional
          advice.
        </p>
      </footer>
    </section>
  );
}

export default ReadingResult;
