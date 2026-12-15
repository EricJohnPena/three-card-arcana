import { Sparkles, LoaderCircle } from "lucide-react";

import Button from "./common/Button";

function ReadingControls({ hasReading, canDraw, isLoading, onDraw, onReset }) {
  const drawButtonLabel = isLoading
    ? "Preparing Deck..."
    : hasReading
      ? "Draw Again"
      : "Draw Your Cards";

  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 sm:max-w-none sm:flex-row">
      <Button onClick={onDraw} disabled={!canDraw} className="w-full sm:w-auto">
        {isLoading ? (
          <LoaderCircle
            size={18}
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <Sparkles size={18} aria-hidden="true" />
        )}

        {drawButtonLabel}
      </Button>

      {hasReading && (
        <Button variant="secondary" onClick={onReset} disabled={isLoading}>
          Reset reading
        </Button>
      )}
    </div>
  );
}

export default ReadingControls;
