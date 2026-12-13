import { describe, expect, it } from "vitest";

import {
  tarotReducer,
  initialTarotState,
  TAROT_ACTIONS,
} from "../tarotReducer";

import { MAX_HISTORY_ENTRIES } from "../../constants/storage";

const cards = [
  {
    id: "ar00",
    name: "The Fool",
    meaning: "New beginnings.",
    isReversed: false,
  },
  {
    id: "ar01",
    name: "The Magician",
    meaning: "Resourcefulness.",
    isReversed: false,
  },
  {
    id: "ar17",
    name: "The Star",
    meaning: "Hope and renewal.",
    isReversed: true,
  },
];

function createEntry(id = "reading-1") {
  return {
    id,
    createdAt: "2026-12-12T00:00:00.000Z",
    cards,
  };
}

function drawReading(state, entry = createEntry()) {
  return tarotReducer(state, {
    type: TAROT_ACTIONS.DRAW_READING,
    payload: entry,
  });
}

describe("tarotReducer", () => {
  it("sets the active cards", () => {
    const result = drawReading(initialTarotState);

    expect(result.drawnCards).toEqual(cards);
  });

  it("adds a reading to history", () => {
    const result = drawReading(initialTarotState);

    expect(result.history).toHaveLength(1);
  });

  it("increments the reading version", () => {
    const result = drawReading(initialTarotState);

    expect(result.readingVersion).toBe(1);
  });

  it("places the newest reading first", () => {
    let state = drawReading(initialTarotState, createEntry("first"));

    state = drawReading(state, createEntry("second"));

    expect(state.history[0].id).toBe("second");
  });

  it("limits the reading history", () => {
    let state = initialTarotState;

    for (let i = 0; i < MAX_HISTORY_ENTRIES + 5; i++) {
      state = drawReading(state, createEntry(`reading-${i}`));
    }

    expect(state.history).toHaveLength(MAX_HISTORY_ENTRIES);
  });

  it("resets cards without deleting history", () => {
    const state = drawReading(initialTarotState);

    const result = tarotReducer(state, {
      type: TAROT_ACTIONS.RESET_READING,
    });

    expect(result.drawnCards).toEqual([]);
    expect(result.history).toHaveLength(1);
  });

  it("restores a previous reading", () => {
    const state = {
      ...initialTarotState,
      history: [createEntry()],
    };

    const result = tarotReducer(state, {
      type: TAROT_ACTIONS.RESTORE_READING,
      payload: "reading-1",
    });

    expect(result.drawnCards).toEqual(cards);
    expect(result.history).toHaveLength(1);
  });

  it("ignores nonexistent history entries", () => {
    const result = tarotReducer(initialTarotState, {
      type: TAROT_ACTIONS.RESTORE_READING,
      payload: "missing-id",
    });

    expect(result).toBe(initialTarotState);
  });

  it("deletes an individual history entry", () => {
    const state = drawReading(initialTarotState);

    const result = tarotReducer(state, {
      type: TAROT_ACTIONS.DELETE_HISTORY_ENTRY,
      payload: "reading-1",
    });

    expect(result.history).toEqual([]);
  });

  it("clears history without resetting cards", () => {
    const state = drawReading(initialTarotState);

    const result = tarotReducer(state, {
      type: TAROT_ACTIONS.CLEAR_HISTORY,
    });

    expect(result.history).toEqual([]);
    expect(result.drawnCards).toEqual(cards);
  });

  it("updates reading preferences", () => {
    const result = tarotReducer(initialTarotState, {
      type: TAROT_ACTIONS.UPDATE_PREFERENCES,
      payload: {
        allowReversed: false,
      },
    });

    expect(result.preferences.allowReversed).toBe(false);
  });

  it("rejects invalid preference values", () => {
    const result = tarotReducer(initialTarotState, {
      type: TAROT_ACTIONS.UPDATE_PREFERENCES,
      payload: {
        allowReversed: "false",
      },
    });

    expect(result).toBe(initialTarotState);
  });

  it("returns the existing state for unknown actions", () => {
    const result = tarotReducer(initialTarotState, {
      type: "UNKNOWN_ACTION",
    });

    expect(result).toBe(initialTarotState);
  });

  it("does not mutate the original state", () => {
    const state = Object.freeze({
      ...initialTarotState,
      history: Object.freeze([]),
    });

    const result = drawReading(state);

    expect(state.history).toEqual([]);
    expect(result.history).toHaveLength(1);
  });
});
