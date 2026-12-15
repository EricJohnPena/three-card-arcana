import { AlertCircle, Clock, RefreshCw, Timer, WifiOff } from "lucide-react";

import Button from "../common/Button";

const ERROR_PRESENTATION = {
  AI_RATE_LIMIT: {
    title: "AI usage limit reached",
    icon: Clock,
    canRetry: false,
  },
  AI_TIMEOUT: {
    title: "Your reading took too long",
    icon: Timer,
    canRetry: true,
  },
  AI_NETWORK_ERROR: {
    title: "Connection interrupted",
    icon: WifiOff,
    canRetry: true,
  },
  AI_INVALID_RESPONSE: {
    title: "An unexpected response",
    icon: AlertCircle,
    canRetry: true,
  },
  VALIDATION_ERROR: {
    title: "Review your reading request",
    icon: AlertCircle,
    canRetry: false,
  },
};

const DEFAULT_PRESENTATION = {
  title: "Unable to generate your reading",
  icon: AlertCircle,
  canRetry: true,
};

export default function AIReadingError({ error, onRetry }) {
  if (!error) {
    return null;
  }

  const presentation =
    error.status === 429
      ? ERROR_PRESENTATION.AI_RATE_LIMIT
      : (ERROR_PRESENTATION[error.code] ?? DEFAULT_PRESENTATION);

  const Icon = presentation.icon;

  return (
    <div
      className="
        mt-6 rounded-xl border
        border-red-500/30 bg-red-500/5 p-5
      "
    >
      <div role="alert">
        <div className="flex items-center gap-3">
          <Icon
            size={22}
            className="shrink-0 text-red-300"
            aria-hidden="true"
          />

          <h3 className="font-semibold text-red-300">{presentation.title}</h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-moonlight">
          {error.message || "Please try again later."}
        </p>

        <p className="mt-2 text-sm text-muted">
          Your traditional reading remains available.
        </p>
      </div>

      {presentation.canRetry && (
        <Button
          type="button"
          variant="secondary"
          onClick={onRetry}
          className="mt-4"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  );
}
