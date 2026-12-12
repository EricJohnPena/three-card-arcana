import {
  LoaderCircle,
  AlertCircle,
  RotateCcw,
  CheckCircle,
} from "lucide-react";

import Button from "./Button";

function ReadingStatus({ isLoading, error, deckSize, onRetry }) {
  if (isLoading) {
    return (
      <div
        role="status"
        className="mx-auto mb-8 flex max-w-lg items-center justify-center gap-3 rounded-xl border border-arcane-border bg-arcana p-4"
      >
        <LoaderCircle
          size={22}
          className="animate-spin text-gold motion-reduce:animate-none"
          aria-hidden="true"
        />

        <p className="text-sm text-muted">Preparing your tarot deck...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mb-8 max-w-lg rounded-xl border border-red-400/30 bg-red-400/5 p-6 text-center">
        <div role="alert">
          <AlertCircle
            size={28}
            className="mx-auto mb-3 text-red-400"
            aria-hidden="true"
          />

          <h3 className="font-semibold text-red-400">Connection interrupted</h3>

          <p className="mt-2 text-sm text-muted">{error}</p>
        </div>

        <Button variant="secondary" onClick={onRetry} className="mt-5">
          <RotateCcw size={16} aria-hidden="true" />
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="mb-8 flex items-center justify-center gap-2 text-xs text-muted"
    >
      <CheckCircle size={16} className="text-emerald-400" aria-hidden="true" />
      {deckSize} tarot cards ready
    </div>
  );
}

export default ReadingStatus;
