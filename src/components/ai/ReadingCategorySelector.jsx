import { useId } from "react";

import {
  Sparkles,
  Heart,
  Briefcase,
  Wallet,
  Sprout,
  CheckCircle,
} from "lucide-react";

import { AI_READING_CATEGORIES } from "../../constants/ai";

const CATEGORY_ICONS = {
  general: Sparkles,
  love: Heart,
  career: Briefcase,
  finances: Wallet,
  "personal-growth": Sprout,
};

export default function ReadingCategorySelector({
  value,
  onChange,
  disabled = false,
}) {
  const groupId = useId();

  return (
    <fieldset disabled={disabled}>
      <legend className="mb-3 text-sm font-semibold text-moonlight">
        Choose your reading focus
      </legend>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {AI_READING_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.value] ?? Sparkles;

          const isSelected = value === category.value;

          const inputId = `${groupId}-${category.value}`;

          return (
            <label
              key={category.value}
              htmlFor={inputId}
              className="relative block"
            >
              <input
                id={inputId}
                type="radio"
                name={`${groupId}-category`}
                value={category.value}
                checked={isSelected}
                onChange={() => onChange(category.value)}
                className="peer sr-only"
              />

              <div
                className={`
                  h-full cursor-pointer rounded-xl
                  border p-4 transition-colors
                  peer-focus-visible:ring-2
                  peer-focus-visible:ring-gold
                  peer-focus-visible:ring-offset-2
                  peer-focus-visible:ring-offset-midnight
                  peer-disabled:cursor-not-allowed
                  peer-disabled:opacity-50
                  ${
                    isSelected
                      ? "border-gold bg-twilight"
                      : "border-arcane-border bg-arcana hover:border-gold/50"
                  }
                `}
              >
                <div className="mb-3 flex items-center justify-between">
                  <Icon size={22} className="text-gold" aria-hidden="true" />

                  {isSelected && (
                    <CheckCircle
                      size={16}
                      className="text-gold"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <span className="block text-sm font-semibold text-moonlight">
                  {category.label}
                </span>

                <span className="mt-1 block text-xs leading-relaxed text-muted">
                  {category.description}
                </span>
              </div>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
