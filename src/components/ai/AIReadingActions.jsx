import { Copy, Share2 } from "lucide-react";

import Button from "../common/Button";

import { useToast } from "../../hooks/useToast";

import { formatAIReading } from "../../utils/formatAIReading";

export default function AIReadingActions({ reading, cards }) {
  const { showToast } = useToast();

  const formattedReading = formatAIReading(reading, cards);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formattedReading);

      showToast("AI reading copied to clipboard.", { type: "success" });
    } catch {
      showToast("Unable to copy your reading.", { type: "error" });
    }
  }

  async function handleShare() {
    if (typeof navigator.share !== "function") {
      await handleCopy();
      return;
    }

    try {
      await navigator.share({
        title: reading.title,
        text: formattedReading,
      });
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      showToast("Unable to share your reading.", { type: "error" });
    }
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Button type="button" variant="secondary" onClick={handleCopy}>
        <Copy size={16} aria-hidden="true" />
        Copy reading
      </Button>

      <Button type="button" variant="secondary" onClick={handleShare}>
        <Share2 size={16} aria-hidden="true" />
        Share reading
      </Button>
    </div>
  );
}
