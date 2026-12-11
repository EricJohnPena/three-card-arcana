function ReadingControls({ hasReading, onDraw, onReset }) {
  return (
    <div className="reading-controls">
      <button type="button" onClick={onDraw}>
        {hasReading ? "Draw Again" : "Draw Your Cards"}
      </button>

      <button type="button" onClick={onReset} disabled={!hasReading}>
        Reset Reading
      </button>
    </div>
  );
}

export default ReadingControls;
