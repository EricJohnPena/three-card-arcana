import SectionHeading from "../common/SectionHeading";
import ReadingStatus from "../common/ReadingStatus";
import TarotSpread from "../TarotSpread";
import ReadingControls from "../ReadingControls";
import ReadingResult from "../ReadingResult";
import ReadingSkeleton from "../ReadingSkeleton";
import AIReadingPanel from "../AIReadingPanel";

function ReadingSection({
  drawnCards,
  hasReading,
  isLoading,
  error,
  deckSize,
  deckSource,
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
        deckSource={deckSource}
        onRetry={onRetry}
      />

      <p role="status" className="sr-only">
        {hasReading
          ? `Your reading is ready. ${drawnCards
              .map((card) => card.name)
              .join(", ")}.`
          : ""}
      </p>

      {!isLoading && !error && deckSource === "local" && (
        <p role="status" className="mb-4 text-center text-xs text-muted">
          Using the locally bundled tarot deck.
        </p>
      )}

      {isLoading && !hasReading ? (
        <ReadingSkeleton />
      ) : (
        <TarotSpread cards={drawnCards} readingVersion={readingVersion} />
      )}

      <ReadingControls
        hasReading={hasReading}
        canDraw={canDraw}
        isLoading={isLoading}
        onDraw={onDraw}
        onReset={onReset}
      />
      {hasReading && reading && (
        <ReadingResult
          key={`reading-result-${readingVersion}`}
          reading={reading}
        />
      )}

      {hasReading && (
        <AIReadingPanel
          key={`ai-reading-${readingVersion}`}
          cards={drawnCards}
        />
      )}

      <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-muted">
        Each reading contains three randomly selected cards representing your
        past, present, and future.
      </p>
    </section>
  );
}

export default ReadingSection;
