import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
if (typeof window !== "undefined") {
  Object.defineProperty(window.HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    writable: true,
    value: vi.fn(),
  });
}

afterEach(() => {
  if (typeof document !== "undefined") {
    cleanup();
  }

  if (typeof localStorage !== "undefined") {
    localStorage.clear();
  }

  vi.useRealTimers();
});
