function TarotCardBack({ position }) {
  return (
    <div className="flex flex-col items-center">
      <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-gold sm:text-sm">
        {position}
      </h3>

      <div className="aspect-[2/3] w-full max-w-48 rounded-xl border border-gold/60 bg-linear-to-br from-twilight to-arcana p-2 shadow-card sm:p-3">
        <svg
          viewBox="0 0 120 180"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
          className="h-full w-full text-gold"
        >
          {/* Inner border */}
          <rect x="3" y="3" width="114" height="174" rx="6" opacity="0.5" />

          {/* Outer diamond */}
          <path d="M60 12 L108 90 L60 168 L12 90 Z" opacity="0.6" />

          {/* Decorative circles */}
          <circle cx="60" cy="90" r="30" />

          <circle cx="60" cy="90" r="23" strokeDasharray="2 4" opacity="0.6" />

          {/* Central star */}
          <path
            d="M60 65 L66 84 L85 90 L66 96 L60 115 L54 96 L35 90 L54 84 Z"
            fill="currentColor"
          />

          {/* Top and bottom ornaments */}
          <circle cx="60" cy="27" r="3" />
          <circle cx="60" cy="153" r="3" />

          {/* Corner ornaments */}
          <circle cx="15" cy="15" r="2" fill="currentColor" />
          <circle cx="105" cy="15" r="2" fill="currentColor" />
          <circle cx="15" cy="165" r="2" fill="currentColor" />
          <circle cx="105" cy="165" r="2" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

export default TarotCardBack;
