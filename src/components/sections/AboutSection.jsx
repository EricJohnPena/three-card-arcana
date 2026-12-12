import { Moon, Sun, Star } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const readingPositions = [
  {
    title: "Past",
    icon: Moon,
    description:
      "Reflect on the experiences, decisions, and influences that have shaped your journey.",
  },
  {
    title: "Present",
    icon: Sun,
    description:
      "Explore your current circumstances, emotions, and the challenges surrounding you.",
  },
  {
    title: "Future",
    icon: Star,
    description:
      "Consider emerging possibilities and potential paths as you move forward.",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-y border-arcane-border/60 bg-arcana/50 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="about-title"
          eyebrow="Understanding the spread"
          title="Three Cards. Three Perspectives."
          description="Each position offers a different perspective for personal reflection."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {readingPositions.map((position) => {
            const Icon = position.icon;

            return (
              <article
                key={position.title}
                className="rounded-2xl border border-arcane-border bg-midnight/50 p-8 text-center"
              >
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                  <Icon
                    size={26}
                    strokeWidth={1.4}
                    className="text-gold"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-xl font-semibold text-gold">
                  {position.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {position.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
