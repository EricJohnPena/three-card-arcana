import { Copy, Share2 } from "lucide-react";

import Button from "./common/Button";

import { useToast } from "../hooks/useToast";

import { formatReading } from "../utils/formatReading";

function ReadingActions({ reading }) {
  const { showToast } = useToast();

  async function copyReading() {
    try {
      const text = formatReading(reading);

      await navigator.clipboard.writeText(text);

      showToast({
        type: "success",
        title: "Reading copied",
        message: "Your interpretation is ready to share.",
      });
    } catch {
      showToast({
        type: "error",
        title: "Unable to copy reading",
        message: "You can select and copy the reading text manually.",
      });
    }
  }

  async function shareReading() {
    if (typeof navigator.share !== "function") {
      await copyReading();
      return;
    }

    try {
      await navigator.share({
        title: "My Three-Card Arcana Reading",
        text: formatReading(reading),
      });

      showToast({
        type: "success",
        title: "Reading shared",
        message: "Your tarot reading is ready to share.",
      });
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      await copyReading();
    }
  }

  if (!reading) {
    return null;
  }

  return (
    <div
      className="
        mt-8 flex flex-wrap justify-center gap-3
        border-t border-arcane-border pt-6
      "
    >
      <Button variant="secondary" onClick={copyReading}>
        <Copy size={16} aria-hidden="true" />
        Copy Reading
      </Button>

      <Button variant="secondary" onClick={shareReading}>
        <Share2 size={16} aria-hidden="true" />
        Share Reading
      </Button>
    </div>
  );
}

export default ReadingActions;
