import SectionHeading from "../common/SectionHeading";
import ReadingStatus from "../common/ReadingStatus";
import TarotSpread from "../TarotSpread";
import ReadingControls from "../ReadingControls";
import ReadingResult from "../ReadingResult";
import ReadingPreferences from "../ReadingPreferences";
import ReadingHistory from "../ReadingHistory";

function ReadingSection({
  drawnCards,
  hasReading,
  isLoading,
  error,
  deckSize,
  canDraw,
  onDraw,
  onReset,
  onRetry,
  readingVersion,
  reading,
}) {
  return (
    <section
      id="reading"
      aria-labelledby="reading-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="reading-title"
        eyebrow="Your journey begins"
        title="Your Three Cards"
        description="Take a moment to reflect on your journey, then draw your cards."
      />

      <ReadingStatus
        isLoading={isLoading}
        error={error}
        deckSize={deckSize}
        onRetry={onRetry}
      />

      <p role="status" className="sr-only">
        {hasReading
          ? `Your reading is ready. ${drawnCards
              .map((card) => card.name)
              .join(", ")}.`
          : ""}
      </p>

      <div
        aria-busy={isLoading}
        className={isLoading || error ? "opacity-50" : "opacity-100"}
      >
        <TarotSpread cards={drawnCards} readingVersion={readingVersion} />
      </div>

      <ReadingControls
        hasReading={hasReading}
        canDraw={canDraw}
        isLoading={isLoading}
        onDraw={onDraw}
        onReset={onReset}
      />
      {hasReading && reading && <ReadingResult reading={reading} />}

      <ReadingPreferences />

      <ReadingHistory />

      <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-muted">
        Each reading contains three randomly selected cards representing your
        past, present, and future.
      </p>
    </section>
  );
}

export default ReadingSection;
