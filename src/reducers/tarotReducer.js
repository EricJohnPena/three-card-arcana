import { DEFAULT_PREFERENCES, MAX_HISTORY_ENTRIES } from "../constants/storage";

export const TAROT_ACTIONS = {
  DRAW_READING: "DRAW_READING",
  RESET_READING: "RESET_READING",
  RESTORE_READING: "RESTORE_READING",
  DELETE_HISTORY_ENTRY: "DELETE_HISTORY_ENTRY",
  CLEAR_HISTORY: "CLEAR_HISTORY",
  UPDATE_PREFERENCES: "UPDATE_PREFERENCES",
};

export const initialTarotState = {
  drawnCards: [],
  readingVersion: 0,
  history: [],
  preferences: {
    ...DEFAULT_PREFERENCES,
  },
};

export function tarotReducer(state, action) {
  switch (action.type) {
    case TAROT_ACTIONS.DRAW_READING: {
      const entry = action.payload;

      return {
        ...state,
        drawnCards: entry.cards,
        readingVersion: state.readingVersion + 1,
        history: [entry, ...state.history].slice(0, MAX_HISTORY_ENTRIES),
      };
    }

    case TAROT_ACTIONS.RESET_READING:
      return {
        ...state,
        drawnCards: [],
        readingVersion: state.readingVersion + 1,
      };

    case TAROT_ACTIONS.RESTORE_READING: {
      const entry = state.history.find((item) => item.id === action.payload);

      if (!entry) {
        return state;
      }

      return {
        ...state,
        drawnCards: entry.cards,
        readingVersion: state.readingVersion + 1,
      };
    }

    case TAROT_ACTIONS.DELETE_HISTORY_ENTRY:
      return {
        ...state,
        history: state.history.filter((entry) => entry.id !== action.payload),
      };

    case TAROT_ACTIONS.CLEAR_HISTORY:
      return {
        ...state,
        history: [],
      };

    case TAROT_ACTIONS.UPDATE_PREFERENCES: {
      const allowReversed = action.payload?.allowReversed;

      if (typeof allowReversed !== "boolean") {
        return state;
      }

      return {
        ...state,
        preferences: {
          ...state.preferences,
          allowReversed,
        },
      };
    }

    default:
      return state;
  }
}
