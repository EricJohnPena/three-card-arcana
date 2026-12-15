import { useId } from "react";

import { Sparkles, Compass, Moon } from "lucide-react";

import AIReadingActions from "./AIReadingActions";

import { getAIReadingCategory } from "../../constants/ai";

export default function AIReadingResult({ reading, cards }) {
  const titleId = useId();

  if (!reading) {
    return null;
  }

  const category = getAIReadingCategory(reading.category);

  const isAI = reading.source === "ai";

  return (
    <article
      aria-labelledby={titleId}
      className="
        ai-reading-reveal mt-8 space-y-6
        rounded-2xl border border-arcane-border
        bg-arcana p-5 sm:p-8
      "
    >
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-gold">
          <Sparkles size={16} aria-hidden="true" />

          <span>
            {isAI ? "AI-generated interpretation" : "Demo interpretation"}
          </span>

          <span aria-hidden="true">·</span>

          <span>{category?.label ?? "General"}</span>
        </div>

        <h3
          id={titleId}
          className="font-display text-2xl leading-snug text-gold sm:text-3xl"
        >
          {reading.title}
        </h3>
      </header>

      <p className="whitespace-pre-line break-words leading-relaxed text-moonlight">
        {reading.summary}
      </p>

      <div className="border-t border-arcane-border pt-6">
        <div className="mb-3 flex items-center gap-2">
          <Compass size={20} className="text-gold" aria-hidden="true" />

          <h4 className="font-semibold text-gold">Guidance</h4>
        </div>

        <p className="whitespace-pre-line break-words leading-relaxed text-moonlight">
          {reading.guidance}
        </p>
      </div>

      <div className="space-y-3 rounded-xl border border-gold/20 bg-twilight p-5">
        <div className="flex items-center gap-2">
          <Moon size={20} className="text-gold" aria-hidden="true" />

          <h4 className="font-semibold text-gold">Reflection question</h4>
        </div>

        <p className="break-words italic leading-relaxed text-moonlight">
          {reading.reflectionQuestion}
        </p>
      </div>

      <AIReadingActions reading={reading} cards={cards} />

      <p className="border-t border-arcane-border pt-4 text-xs leading-relaxed text-muted">
        For entertainment and personal reflection. AI-generated interpretations
        may contain inaccuracies and do not replace professional advice.
      </p>
    </article>
  );
}
