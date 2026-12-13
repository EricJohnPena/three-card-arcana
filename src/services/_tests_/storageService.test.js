import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  loadTarotState,
  saveTarotState,
  clearTarotStorage,
} from "../storageService";

import { STORAGE_KEY, STORAGE_VERSION } from "../../constants/storage";

import { initialTarotState } from "../../reducers/tarotReducer";

let storage;

beforeEach(() => {
  storage = new Map();

  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,

      setItem: (key, value) => storage.set(key, String(value)),

      removeItem: (key) => storage.delete(key),
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("storageService", () => {
  it("returns null when no data exists", () => {
    expect(loadTarotState()).toBeNull();
  });

  it("saves application state", () => {
    expect(saveTarotState(initialTarotState)).toBe(true);

    expect(storage.has(STORAGE_KEY)).toBe(true);
  });

  it("includes the storage version", () => {
    saveTarotState(initialTarotState);

    const saved = JSON.parse(storage.get(STORAGE_KEY));

    expect(saved.version).toBe(STORAGE_VERSION);
  });

  it("restores user preferences", () => {
    saveTarotState({
      ...initialTarotState,
      preferences: {
        allowReversed: false,
      },
    });

    expect(loadTarotState().preferences.allowReversed).toBe(false);
  });

  it("does not persist the animation version", () => {
    saveTarotState({
      ...initialTarotState,
      readingVersion: 10,
    });

    const saved = JSON.parse(storage.get(STORAGE_KEY));

    expect(saved.data).not.toHaveProperty("readingVersion");
  });

  it("handles malformed JSON", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    storage.set(STORAGE_KEY, "invalid-json");

    expect(loadTarotState()).toBeNull();
  });

  it("rejects unsupported storage versions", () => {
    storage.set(
      STORAGE_KEY,
      JSON.stringify({
        version: -1,
        data: initialTarotState,
      }),
    );

    expect(loadTarotState()).toBeNull();
  });

  it("falls back to default preferences", () => {
    storage.set(
      STORAGE_KEY,
      JSON.stringify({
        version: STORAGE_VERSION,
        data: {
          preferences: {
            allowReversed: "invalid",
          },
        },
      }),
    );

    expect(loadTarotState().preferences.allowReversed).toBe(true);
  });

  it("filters invalid history entries", () => {
    storage.set(
      STORAGE_KEY,
      JSON.stringify({
        version: STORAGE_VERSION,
        data: {
          history: [null, {}, { id: "invalid" }],
        },
      }),
    );

    expect(loadTarotState().history).toEqual([]);
  });

  it("handles unavailable browser storage", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    vi.stubGlobal("window", {
      localStorage: {
        setItem() {
          throw new Error("Storage unavailable");
        },
      },
    });

    expect(saveTarotState(initialTarotState)).toBe(false);
  });

  it("clears the saved application data", () => {
    saveTarotState(initialTarotState);

    expect(clearTarotStorage()).toBe(true);
    expect(loadTarotState()).toBeNull();
  });
});
