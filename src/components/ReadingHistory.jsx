import { useState } from "react";

import { useTarotContext } from "../hooks/useTarotContext";
import { useToast } from "../hooks/useToast";

import { TAROT_ACTIONS } from "../reducers/tarotReducer";
import { MAX_HISTORY_ENTRIES } from "../constants/storage";

import ReadingHistoryItem from "./ReadingHistoryItem";
import Modal from "./common/Modal";
import Button from "./common/Button";

function ReadingHistory({ onRestoreComplete }) {
  const { state, dispatch } = useTarotContext();
  const { showToast } = useToast();

  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  const { history } = state;

  function restoreReading(id) {
    dispatch({
      type: TAROT_ACTIONS.RESTORE_READING,
      payload: id,
    });

    showToast({
      type: "success",
      title: "Reading restored",
      message: "Your previous cards are now displayed.",
    });

    onRestoreComplete?.();

    requestAnimationFrame(() => {
      document.getElementById("reading")?.scrollIntoView({
        behavior: "instant",
      });
    });
  }

  function deleteReading(id) {
    dispatch({
      type: TAROT_ACTIONS.DELETE_HISTORY_ENTRY,
      payload: id,
    });

    showToast({
      type: "info",
      title: "Reading removed",
      message: "The entry was removed from your history.",
    });
  }

  function clearHistory() {
    dispatch({
      type: TAROT_ACTIONS.CLEAR_HISTORY,
    });

    setIsClearModalOpen(false);

    showToast({
      type: "success",
      title: "History cleared",
      message: "All saved history entries were removed.",
    });
  }

  return (
    <div className="space-y-6">
      {/* History description and actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Revisit your previous tarot readings.
        </p>

        {history.length > 0 && (
          <Button variant="danger" onClick={() => setIsClearModalOpen(true)}>
            Clear History
          </Button>
        )}
      </div>

      {/* Empty state or saved readings */}
      {history.length === 0 ? (
        <div
          className="
            rounded-xl border border-dashed
            border-gold/20 px-6 py-10 text-center
          "
        >
          <span aria-hidden="true" className="text-3xl text-gold">
            ✧
          </span>

          <h3 className="mt-4 text-lg text-gold">No saved readings yet</h3>

          <p className="mt-2 text-sm text-muted">
            Your readings will appear here after you draw your cards.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs text-muted">
            {history.length} / {MAX_HISTORY_ENTRIES}
            {" saved readings"}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {history.map((entry) => (
              <ReadingHistoryItem
                key={entry.id}
                entry={entry}
                onRestore={restoreReading}
                onDelete={deleteReading}
              />
            ))}
          </div>
        </div>
      )}

      {/* Storage information */}
      <p className="text-xs text-muted">
        Readings are stored in this browser. Clearing your browser data may
        remove them.
      </p>

      {/* Clear history confirmation */}
      <Modal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        title="Clear Reading History?"
      >
        <p className="text-sm leading-relaxed text-muted">
          All saved readings will be removed from your history. Your current
          reading will remain unchanged.
        </p>

        <p className="mt-4 text-xs text-red-300">
          This action cannot be undone.
        </p>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Button
            variant="secondary"
            autoFocus
            onClick={() => setIsClearModalOpen(false)}
          >
            Cancel
          </Button>

          <Button variant="danger" onClick={clearHistory}>
            Clear History
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default ReadingHistory;
