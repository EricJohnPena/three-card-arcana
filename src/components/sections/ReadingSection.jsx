import SectionHeading from "../common/SectionHeading";
import ReadingStatus from "../common/ReadingStatus";
import TarotSpread from "../TarotSpread";
import ReadingControls from "../ReadingControls";
import ReadingResult from "../ReadingResult";
import ReadingSkeleton from "../ReadingSkeleton";
import AIReadingPanel from "../AIReadingPanel";
import { useScrollToReading } from "../../hooks/useScrollToReading";
import ReadingNavigation from "../ReadingNavigation";
import { BookOpen, ArrowDown, Sparkles } from "lucide-react";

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
  const spreadRef = useScrollToReading(readingVersion, hasReading);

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
        <div id="drawn-cards" ref={spreadRef} className="scroll-mt-24">
          {hasReading && <ReadingNavigation />}

          <TarotSpread cards={drawnCards} readingVersion={readingVersion} />
        </div>
      )}

      <ReadingControls
        hasReading={hasReading}
        canDraw={canDraw}
        isLoading={isLoading}
        onDraw={onDraw}
        onReset={onReset}
      />
      {hasReading && (
        <div className="my-8 space-y-4 text-center">
          <div className="space-y-2">
            <p className="font-display text-xl text-gold">
              What do your cards mean together?
            </p>

            <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted">
              Each card tells part of your story. Discover how all three connect
              in your complete reading below.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#traditional-reading"
              className="
          inline-flex min-h-11 items-center
          justify-center gap-2 rounded-lg
          border border-gold/30 px-4 py-3
          text-sm font-medium text-gold
          transition-colors hover:bg-gold/10
        "
            >
              <BookOpen size={16} aria-hidden="true" />
              Read full interpretation
              <ArrowDown size={16} aria-hidden="true" />
            </a>

            <a
              href="#ai-reading"
              className="
          inline-flex min-h-11 items-center
          justify-center gap-2 rounded-lg
          border border-mystic/40
          bg-mystic/10 px-4 py-3
          text-sm font-medium text-moonlight
          transition-colors hover:bg-mystic/20
        "
            >
              <Sparkles size={16} className="text-mystic" aria-hidden="true" />
              Explore with AI
            </a>
          </div>
        </div>
      )}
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
