function ReadingControls({ hasReading, onDraw, onReset }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
      <button
        type="button"
        onClick={onDraw}
        className="
          w-full rounded-lg bg-gold px-8 py-3
          text-sm font-semibold text-midnight
          transition duration-200
          hover:bg-gold/90 hover:shadow-glow
          active:scale-95
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-gold
          motion-reduce:transition-none
          motion-reduce:transform-none
          sm:w-auto
        "
      >
        {hasReading ? "Draw Again" : "Draw Your Cards"}
      </button>

      <button
        type="button"
        onClick={onReset}
        disabled={!hasReading}
        className="
          w-full rounded-lg border border-arcane-border
          px-8 py-3 text-sm font-medium text-moonlight
          transition-colors duration-200
          enabled:hover:border-gold/50
          enabled:hover:bg-twilight
          disabled:opacity-40
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-gold
          motion-reduce:transition-none
          sm:w-auto
        "
      >
        Reset Reading
      </button>
    </div>
  );
}

export default ReadingControls;
