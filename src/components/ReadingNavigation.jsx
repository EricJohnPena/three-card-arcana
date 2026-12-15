import { ArrowDown, BookOpen, Sparkles, ChevronsDown } from "lucide-react";

const navigationItems = [
  {
    id: "traditional-reading",
    title: "Traditional Reading",
    description: "Discover your spread's overall meaning.",
    icon: BookOpen,
    className: "border-gold/30 bg-gold/5 hover:bg-gold/10",
    iconClassName: "text-gold",
  },
  {
    id: "ai-reading",
    title: "Personalized AI Reading",
    description: "Explore a deeper interpretation with AI.",
    icon: Sparkles,
    className: "border-mystic/40 bg-mystic/10 hover:bg-mystic/20",
    iconClassName: "text-mystic",
  },
];

export default function ReadingNavigation() {
  return (
    <nav
      aria-label="Reading navigation"
      className="
        mb-8 space-y-4 rounded-2xl
        border border-gold/20
        bg-arcana p-4 sm:p-6
      "
    >
      <div className="flex items-start gap-3">
        <Sparkles
          size={24}
          className="mt-1 shrink-0 text-gold"
          aria-hidden="true"
        />

        <div className="space-y-1">
          <h3 className="font-display text-lg text-gold">
            Your reading is ready
          </h3>

          <p className="text-sm leading-relaxed text-muted">
            There is more to discover beyond your cards. Jump to an
            interpretation or explore each card below.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`
                group flex min-h-20 items-center
                gap-3 rounded-xl border p-4
                transition-colors
                ${item.className}
              `}
            >
              <Icon
                size={22}
                className={`
                  shrink-0 ${item.iconClassName}
                `}
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-moonlight">
                  {item.title}
                </p>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              <ArrowDown
                size={18}
                className={`
                  shrink-0 ${item.iconClassName}
                `}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2">
        <ChevronsDown
          size={16}
          className="shrink-0 text-gold"
          aria-hidden="true"
        />

        <p className="text-center text-xs text-muted">
          Or scroll down to explore your three cards
        </p>
      </div>
    </nav>
  );
}
