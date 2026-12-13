function TarotCardBack() {
  return (
    <div className="tarot-artwork" role="img" aria-label="Face-down tarot card">
      <svg viewBox="0 0 180 300" className="h-full w-full" aria-hidden="true">
        <rect width="180" height="300" fill="#171326" />

        <rect
          x="9"
          y="9"
          width="162"
          height="282"
          rx="6"
          fill="none"
          stroke="#d4af77"
        />

        <rect
          x="16"
          y="16"
          width="148"
          height="268"
          rx="4"
          fill="none"
          stroke="#d4af77"
          opacity="0.4"
        />

        <path
          d="M90 35 L155 150 L90 265 L25 150 Z"
          fill="none"
          stroke="#d4af77"
        />

        <circle cx="90" cy="150" r="42" fill="none" stroke="#d4af77" />

        <circle
          cx="90"
          cy="150"
          r="34"
          fill="none"
          stroke="#d4af77"
          strokeDasharray="2 5"
        />

        <path
          d="M90 112 L100 140 L128 150
             L100 160 L90 188 L80 160
             L52 150 L80 140 Z"
          fill="#d4af77"
        />

        <text x="90" y="55" textAnchor="middle" fill="#d4af77" fontSize="20">
          ✧
        </text>

        <text x="90" y="253" textAnchor="middle" fill="#d4af77" fontSize="20">
          ✧
        </text>
      </svg>
    </div>
  );
}

export default TarotCardBack;
