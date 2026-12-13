import {
  STORAGE_KEY,
  STORAGE_VERSION,
  MAX_HISTORY_ENTRIES,
  DEFAULT_PREFERENCES,
} from "../constants/storage";

import { generateReading } from "../utils/generateReading";

function isValidSpread(cards) {
  return generateReading(cards) !== null;
}

function isValidHistoryEntry(entry) {
  return (
    entry !== null &&
    typeof entry === "object" &&
    typeof entry.id === "string" &&
    entry.id.trim().length > 0 &&
    typeof entry.createdAt === "string" &&
    Number.isFinite(Date.parse(entry.createdAt)) &&
    isValidSpread(entry.cards)
  );
}

export function loadTarotState() {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return null;
    }

    const parsed = JSON.parse(storedValue);

    if (
      !parsed ||
      parsed.version !== STORAGE_VERSION ||
      !parsed.data ||
      typeof parsed.data !== "object"
    ) {
      return null;
    }

    const { data } = parsed;

    const history = Array.isArray(data.history)
      ? data.history.filter(isValidHistoryEntry).slice(0, MAX_HISTORY_ENTRIES)
      : [];

    const uniqueHistory = Array.from(
      new Map(history.map((entry) => [entry.id, entry])).values(),
    );

    return {
      drawnCards: isValidSpread(data.drawnCards) ? data.drawnCards : [],

      history: uniqueHistory,

      preferences: {
        ...DEFAULT_PREFERENCES,
        allowReversed:
          typeof data.preferences?.allowReversed === "boolean"
            ? data.preferences.allowReversed
            : DEFAULT_PREFERENCES.allowReversed,
      },
    };
  } catch (error) {
    console.warn("Unable to restore tarot state:", error);

    return null;
  }
}

export function saveTarotState(state) {
  try {
    const storageData = {
      version: STORAGE_VERSION,

      data: {
        drawnCards: state.drawnCards,
        history: state.history,
        preferences: state.preferences,
      },
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storageData));

    return true;
  } catch (error) {
    console.warn("Unable to save tarot state:", error);

    return false;
  }
}

export function clearTarotStorage() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);

    return true;
  } catch (error) {
    console.warn("Unable to clear tarot storage:", error);

    return false;
  }
}
