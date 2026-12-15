import { Sparkles } from "lucide-react";

import Button from "./common/Button";

import { useAIReading } from "../hooks/useAIReading";

import { DEFAULT_AI_CATEGORY } from "../constants/ai";

export default function AIReadingPanel({ cards }) {
  const { reading, error, isLoading, isError, generate, cancel } =
    useAIReading();

  function handleGenerate() {
    void generate(cards, {
      category: DEFAULT_AI_CATEGORY,
      question: "",
    });
  }

  return (
    <section
      aria-labelledby="ai-reading-title"
      className="arcana-panel mt-8 rounded-xl border border-arcane-border p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <Sparkles className="text-gold" aria-hidden="true" />

        <h2 id="ai-reading-title" className="font-display text-xl text-gold">
          AI-enhanced reading
        </h2>
      </div>

      <p className="mb-6 text-sm text-muted">
        Explore a personalized interpretation of your three-card spread.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleGenerate} disabled={isLoading}>
          {isLoading
            ? "Generating reading..."
            : reading
              ? "Generate again"
              : "Generate AI reading"}
        </Button>

        {isLoading && (
          <Button variant="secondary" onClick={cancel}>
            Cancel
          </Button>
        )}
      </div>

      {isLoading && (
        <p role="status" className="mt-4 text-sm text-muted">
          Your interpretation is being prepared.
        </p>
      )}

      {isError && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-500/30 p-4"
        >
          <p className="text-sm text-red-300">{error?.message}</p>

          <p className="mt-2 text-sm text-muted">
            Your traditional reading remains available.
          </p>
        </div>
      )}

      {reading && (
        <article className="mt-6 space-y-5">
          <p className="text-xs uppercase tracking-widest text-muted">
            {reading.source === "ai"
              ? "AI-generated interpretation"
              : "Demo interpretation"}
          </p>

          <h3 className="font-display text-2xl text-gold">{reading.title}</h3>

          <p className="whitespace-pre-line leading-relaxed text-moonlight">
            {reading.summary}
          </p>

          <div className="rounded-lg bg-twilight p-4">
            <h4 className="mb-2 font-semibold text-gold">Guidance</h4>

            <p className="whitespace-pre-line text-moonlight">
              {reading.guidance}
            </p>
          </div>

          <div className="rounded-lg bg-twilight p-4">
            <h4 className="mb-2 font-semibold text-gold">
              Reflection question
            </h4>

            <p className="italic text-moonlight">
              {reading.reflectionQuestion}
            </p>
          </div>

          <p className="text-xs text-muted">
            For entertainment and personal reflection. AI-generated content may
            contain inaccuracies.
          </p>
        </article>
      )}
    </section>
  );
}
