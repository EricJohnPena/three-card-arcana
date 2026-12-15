import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import { render, screen, waitFor } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import AIReadingActions from "./AIReadingActions";

import { useToast } from "../../hooks/useToast";

vi.mock("../../hooks/useToast", () => ({
  useToast: vi.fn(),
}));

const reading = {
  title: "Renewal",
  summary: "A connected interpretation.",
  guidance: "Reflect on your choices.",
  reflectionQuestion: "What matters to you?",
  category: "general",
  source: "ai",
};

const showToast = vi.fn();

let originalShareDescriptor;

beforeEach(() => {
  vi.resetAllMocks();

  vi.mocked(useToast).mockReturnValue({
    showToast,
  });

  originalShareDescriptor = Object.getOwnPropertyDescriptor(navigator, "share");
});

afterEach(() => {
  vi.restoreAllMocks();

  if (originalShareDescriptor) {
    Object.defineProperty(navigator, "share", originalShareDescriptor);
  } else {
    delete navigator.share;
  }
});

function mockShare(value) {
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value,
  });
}

function renderActions() {
  const user = userEvent.setup();

  render(<AIReadingActions reading={reading} cards={[]} />);

  return user;
}

describe("AIReadingActions", () => {
  it("copies the formatted reading", async () => {
    const user = renderActions();

    const writeText = vi.spyOn(navigator.clipboard, "writeText");

    await user.click(
      screen.getByRole("button", {
        name: /^copy reading$/i,
      }),
    );

    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(reading.title),
    );

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith({
        type: "success",
        title: "AI reading copied",
        message: "Your personalized interpretation is ready to share.",
      });
    });
  });

  it("uses native sharing when available", async () => {
    const share = vi.fn().mockResolvedValue();

    mockShare(share);

    const user = renderActions();

    await user.click(
      screen.getByRole("button", {
        name: /^share reading$/i,
      }),
    );

    expect(share).toHaveBeenCalledWith({
      title: reading.title,
      text: expect.stringContaining(reading.summary),
    });

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith({
        type: "success",
        title: "Reading shared",
        message:
          "Your personalized interpretation was sent to the share service.",
      });
    });
  });

  it("falls back to copying when sharing is unavailable", async () => {
    mockShare(undefined);

    const user = renderActions();

    const writeText = vi.spyOn(navigator.clipboard, "writeText");

    await user.click(
      screen.getByRole("button", {
        name: /^share reading$/i,
      }),
    );

    expect(writeText).toHaveBeenCalledOnce();

    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(reading.title),
    );

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith({
        type: "success",
        title: "AI reading copied",
        message: "Your personalized interpretation is ready to share.",
      });
    });
  });

  it("handles clipboard failures", async () => {
    const user = renderActions();

    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new Error("Permission denied"),
    );

    await user.click(
      screen.getByRole("button", {
        name: /^copy reading$/i,
      }),
    );

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith({
        type: "error",
        title: "Unable to copy AI reading",
        message: "You can select and copy the interpretation manually.",
      });
    });
  });

  it("handles native sharing failures", async () => {
    const share = vi.fn().mockRejectedValue(new Error("Sharing failed"));

    mockShare(share);

    const user = renderActions();

    await user.click(
      screen.getByRole("button", {
        name: /^share reading$/i,
      }),
    );

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith({
        type: "error",
        title: "Unable to share AI reading",
        message: "Try copying your interpretation instead.",
      });
    });
  });

  it("does not show an error when sharing is cancelled", async () => {
    const share = vi
      .fn()
      .mockRejectedValue(new DOMException("Cancelled", "AbortError"));

    mockShare(share);

    const user = renderActions();

    await user.click(
      screen.getByRole("button", {
        name: /^share reading$/i,
      }),
    );

    expect(share).toHaveBeenCalledOnce();

    expect(showToast).not.toHaveBeenCalled();
  });
});
