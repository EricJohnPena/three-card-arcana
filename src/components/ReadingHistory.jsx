import { useTarotContext } from "../hooks/useTarotContext";

import { TAROT_ACTIONS } from "../reducers/tarotReducer";

import { MAX_HISTORY_ENTRIES } from "../constants/storage";

import ReadingHistoryItem from "./ReadingHistoryItem";

function ReadingHistory() {
  const { state, dispatch } = useTarotContext();

  const { history } = state;

  function restoreReading(id) {
    dispatch({
      type: TAROT_ACTIONS.RESTORE_READING,
      payload: id,
    });

    document.getElementById("reading")?.scrollIntoView({
      behavior: "instant",
    });
  }

  function deleteReading(id) {
    dispatch({
      type: TAROT_ACTIONS.DELETE_HISTORY_ENTRY,
      payload: id,
    });
  }

  function clearHistory() {
    const confirmed = window.confirm(
      "Delete all saved readings? This cannot be undone.",
    );

    if (!confirmed) {
      return;
    }

    dispatch({
      type: TAROT_ACTIONS.CLEAR_HISTORY,
    });
  }

  return (
    <section
      id="history"
      aria-labelledby="history-title"
      className="
        mx-auto mt-12 max-w-5xl
        scroll-mt-24 rounded-2xl
        border border-gold/20
        bg-arcana p-6 sm:p-8
      "
    >
      <header
        className="
          mb-6 flex flex-wrap
          items-start justify-between gap-4
        "
      >
        <div>
          <h2 id="history-title" className="text-2xl text-gold">
            Reading History
          </h2>

          <p className="mt-2 text-sm text-muted">
            Revisit your previous tarot readings.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="
              rounded-lg border border-gold/15
              px-4 py-2 text-xs text-muted
              hover:border-red-400/30
              hover:text-red-400
              focus-visible:outline-2
              focus-visible:outline-gold
            "
          >
            Clear History
          </button>
        )}
      </header>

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
        <>
          <p className="mb-4 text-xs text-muted">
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
        </>
      )}

      <p className="mt-6 text-xs text-muted">
        Readings are stored in this browser. Clearing your browser data may
        remove them.
      </p>
    </section>
  );
}

export default ReadingHistory;
