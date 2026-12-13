import { useTarotContext } from "../hooks/useTarotContext";

import { TAROT_ACTIONS } from "../reducers/tarotReducer";

function ReadingPreferences() {
  const { state, dispatch } = useTarotContext();

  const { allowReversed } = state.preferences;

  function handleOrientationChange(event) {
    dispatch({
      type: TAROT_ACTIONS.UPDATE_PREFERENCES,
      payload: {
        allowReversed: event.target.checked,
      },
    });
  }

  return (
    <section
      aria-labelledby="preferences-title"
      className="
        mx-auto mt-12 max-w-5xl
        rounded-2xl border border-gold/20
        bg-arcana p-6
      "
    >
      <h2 id="preferences-title" className="mb-2 text-xl text-gold">
        Reading Preferences
      </h2>

      <p className="mb-6 text-sm text-muted">
        Customize your tarot reading experience.
      </p>

      <label
        className="
          flex cursor-pointer items-center
          justify-between gap-4
          rounded-xl border border-gold/10
          bg-white/5 p-4
        "
      >
        <span>
          <span className="block text-sm font-medium">
            Allow reversed cards
          </span>

          <span className="mt-1 block text-xs text-muted">
            Include reversed orientations in future readings.
          </span>
        </span>

        <input
          type="checkbox"
          checked={allowReversed}
          onChange={handleOrientationChange}
          className="
            h-5 w-5 shrink-0 cursor-pointer
            accent-gold
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-gold
          "
        />
      </label>

      <p className="mt-4 text-xs text-muted">
        Your preferences are saved on this device.
      </p>
    </section>
  );
}

export default ReadingPreferences;
