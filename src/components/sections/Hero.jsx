import { ArrowDown, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:py-32"
    >
      {/* Decorative background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#241d35_0%,transparent_65%)]"
      />

      <div className="mx-auto max-w-4xl text-center">
        {/* Celestial illustration */}
        <svg
          viewBox="0 0 240 240"
          aria-hidden="true"
          className="mx-auto mb-8 h-36 w-36 text-gold sm:h-48 sm:w-48"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="120" cy="120" r="105" opacity="0.2" />

          <circle
            cx="120"
            cy="120"
            r="90"
            strokeDasharray="2 6"
            opacity="0.5"
          />

          <circle cx="120" cy="120" r="65" opacity="0.5" />

          <path d="M120 15 L138 102 L225 120 L138 138 L120 225 L102 138 L15 120 L102 102 Z" />

          <path d="M120 45 L195 120 L120 195 L45 120 Z" opacity="0.4" />

          <circle cx="120" cy="120" r="18" />

          <circle cx="120" cy="120" r="7" fill="currentColor" />

          <circle cx="45" cy="45" r="2" fill="currentColor" />
          <circle cx="195" cy="45" r="2" fill="currentColor" />
          <circle cx="45" cy="195" r="2" fill="currentColor" />
          <circle cx="195" cy="195" r="2" fill="currentColor" />
        </svg>

        <div className="mb-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
          <Sparkles size={14} aria-hidden="true" />
          Discover the wisdom within
        </div>

        <h1
          id="hero-title"
          className="text-4xl font-bold leading-tight text-gold sm:text-5xl lg:text-7xl"
        >
          The Cards Hold
          <span className="block">a Story.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Explore the connections between your past, present, and future through
          the timeless symbolism of tarot.
        </p>

        <a
          href="#reading"
          className="mt-10 inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 text-sm font-semibold text-midnight transition-colors hover:bg-gold/90 hover:shadow-glow"
        >
          Begin Your Reading
          <ArrowDown size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default Hero;
