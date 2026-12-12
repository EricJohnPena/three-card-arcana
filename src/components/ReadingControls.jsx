import { Sparkles, RotateCcw } from "lucide-react";
import Button from "./common/Button";

function ReadingControls({ hasReading, onDraw, onReset }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 sm:max-w-none sm:flex-row">
      <Button onClick={onDraw} className="w-full sm:w-auto">
        <Sparkles size={18} aria-hidden="true" />

        {hasReading ? "Draw Again" : "Draw Your Cards"}
      </Button>

      <Button
        variant="secondary"
        onClick={onReset}
        disabled={!hasReading}
        className="w-full sm:w-auto"
      >
        <RotateCcw size={16} aria-hidden="true" />
        Reset Reading
      </Button>
    </div>
  );
}

export default ReadingControls;
