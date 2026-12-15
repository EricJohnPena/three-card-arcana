import { useId } from "react";

import { Sparkles, LoaderCircle, Lightbulb } from "lucide-react";

import Button from "../common/Button";

import ReadingCategorySelector from "./ReadingCategorySelector";

import {
  MAX_AI_QUESTION_LENGTH,
  getAIReadingCategory,
} from "../../constants/ai";

export default function AIReadingForm({
  category,
  question,
  onCategoryChange,
  onQuestionChange,
  onGenerate,
  onCancel,
  isLoading = false,
  hasResult = false,
}) {
  const questionId = useId();

  const selectedCategory = getAIReadingCategory(category);

  const characterCount = question.length;

  const isQuestionTooLong = characterCount > MAX_AI_QUESTION_LENGTH;

  const isNearLimit = characterCount >= MAX_AI_QUESTION_LENGTH * 0.9;

  function handleSubmit(event) {
    event.preventDefault();

    if (isLoading || isQuestionTooLong) {
      return;
    }

    onGenerate();
  }

  function handleSuggestedQuestion() {
    if (selectedCategory?.exampleQuestion) {
      onQuestionChange(selectedCategory.exampleQuestion);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ReadingCategorySelector
        value={category}
        onChange={onCategoryChange}
        disabled={isLoading}
      />

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={questionId}
            className="text-sm font-semibold text-moonlight"
          >
            Your question{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>

          <span
            className={`text-xs ${
              isQuestionTooLong
                ? "text-red-300"
                : isNearLimit
                  ? "text-gold"
                  : "text-muted"
            }`}
          >
            {characterCount}/{MAX_AI_QUESTION_LENGTH}
          </span>
        </div>

        <textarea
          id={questionId}
          value={question}
          onChange={(event) => onQuestionChange(event.target.value)}
          maxLength={MAX_AI_QUESTION_LENGTH}
          disabled={isLoading}
          rows={4}
          placeholder={
            selectedCategory?.exampleQuestion ??
            "What would you like to reflect on?"
          }
          aria-invalid={isQuestionTooLong}
          aria-describedby={`${questionId}-help`}
          className="
            w-full resize-y rounded-xl
            border border-arcane-border
            bg-midnight p-4 text-sm
            leading-relaxed text-moonlight
            placeholder:text-muted/70
            focus:border-gold focus:outline-none
            focus:ring-1 focus:ring-gold
            disabled:opacity-50
          "
        />

        <button
          type="button"
          disabled={isLoading}
          onClick={handleSuggestedQuestion}
          className="
            inline-flex items-center gap-2
            text-xs text-gold
            hover:underline
            disabled:opacity-50
          "
        >
          <Lightbulb size={14} aria-hidden="true" />
          Use suggested question
        </button>

        <p
          id={`${questionId}-help`}
          className="text-xs leading-relaxed text-muted"
        >
          You may leave this blank for a broader interpretation. Avoid including
          names, contact details, or sensitive personal information. Your
          question and card details may be sent to an external AI provider.
        </p>

        {isQuestionTooLong && (
          <p role="alert" className="text-xs text-red-300">
            Your question must not exceed {MAX_AI_QUESTION_LENGTH} characters.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          disabled={isLoading || isQuestionTooLong}
          className="flex-1"
        >
          {isLoading ? (
            <LoaderCircle
              size={18}
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Sparkles size={18} aria-hidden="true" />
          )}

          {isLoading
            ? "Generating reading..."
            : hasResult
              ? "Generate another reading"
              : "Generate personalized reading"}
        </Button>

        {isLoading && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
