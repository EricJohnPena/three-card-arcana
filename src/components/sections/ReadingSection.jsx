import SectionHeading from "../common/SectionHeading";
import TarotSpread from "../TarotSpread";
import ReadingControls from "../ReadingControls";

function ReadingSection({ drawnCards, hasReading, onDraw, onReset }) {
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

      <p role="status" className="sr-only">
        {hasReading
          ? `Your reading is ready. ${drawnCards
              .map((card) => card.name)
              .join(", ")}.`
          : "Ready to draw three tarot cards."}
      </p>

      <TarotSpread cards={drawnCards} />

      <ReadingControls
        hasReading={hasReading}
        onDraw={onDraw}
        onReset={onReset}
      />

      <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-muted">
        Each reading contains three randomly selected cards representing your
        past, present, and future.
      </p>
    </section>
  );
}

export default ReadingSection;
