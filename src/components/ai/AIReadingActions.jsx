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

      showToast({
        type: "success",
        title: "AI reading copied",
        message: "Your personalized interpretation is ready to share.",
      });
    } catch {
      showToast({
        type: "error",
        title: "Unable to copy AI reading",
        message: "You can select and copy the interpretation manually.",
      });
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

      showToast({
        type: "success",
        title: "Reading shared",
        message:
          "Your personalized interpretation was sent to the share service.",
      });
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      showToast({
        type: "error",
        title: "Unable to share AI reading",
        message: "Try copying your interpretation instead.",
      });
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
