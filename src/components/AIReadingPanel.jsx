import { useId, useState } from "react";

import { Sparkles } from "lucide-react";

import { useAIReading } from "../hooks/useAIReading";

import { DEFAULT_AI_CATEGORY } from "../constants/ai";

import AIReadingForm from "./ai/AIReadingForm";

import AIReadingSkeleton from "./ai/AIReadingSkeleton";

import AIReadingError from "./ai/AIReadingError";

import AIReadingResult from "./ai/AIReadingResult";

export default function AIReadingPanel({ cards }) {
  const headingId = useId();

  const [category, setCategory] = useState(DEFAULT_AI_CATEGORY);

  const [question, setQuestion] = useState("");

  const {
    reading,
    error,
    isLoading,
    isError,
    generate,
    reset,
    cancel,
    remainingSeconds,
    isCoolingDown,
  } = useAIReading();

  function handleCategoryChange(value) {
    if (isLoading || value === category) {
      return;
    }

    setCategory(value);
    reset();
  }

  function handleQuestionChange(value) {
    if (isLoading || value === question) {
      return;
    }

    setQuestion(value);
    reset();
  }

  function handleGenerate() {
    void generate(cards, {
      category,
      question,
    });
  }

  return (
    <section
      id="ai-reading"
      tabIndex={-1}
      aria-labelledby={headingId}
      className="
        relative mt-10 overflow-hidden
        rounded-2xl border border-arcane-border
        bg-arcana p-5 sm:p-8 scroll-mt-24
      "
    >
      <header className="mb-8 space-y-3 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
          <Sparkles size={28} className="text-gold" aria-hidden="true" />
        </div>

        <p className="text-xs uppercase tracking-widest text-gold">
          The next chapter
        </p>

        <h2
          id={headingId}
          className="font-display text-2xl text-gold sm:text-3xl"
        >
          Beyond the Cards
        </h2>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted">
          Explore a more personalized interpretation of your three-card spread
          with AI-enhanced insights.
        </p>
      </header>

      <AIReadingForm
        category={category}
        question={question}
        onCategoryChange={handleCategoryChange}
        onQuestionChange={handleQuestionChange}
        onGenerate={handleGenerate}
        onCancel={cancel}
        isLoading={isLoading}
        hasResult={Boolean(reading)}
        isCoolingDown={isCoolingDown}
        remainingSeconds={remainingSeconds}
      />

      {isLoading && <AIReadingSkeleton />}

      {isError && <AIReadingError error={error} onRetry={handleGenerate} />}

      {reading && (
        <>
          <p role="status" className="sr-only">
            Your personalized reading is ready.
          </p>

          <AIReadingResult reading={reading} cards={cards} />
        </>
      )}
    </section>
  );
}
