import { describe, expect, it, vi } from "vitest";

import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import ReadingActions from "../ReadingActions";

import ToastProvider from "../../context/ToastProvider";

const reading = {
  title: "A Journey of Renewal",

  theme: "Personal growth",

  interpretations: [
    {
      position: "Past",
      cardName: "The Hermit",
      orientation: "Upright",
      interpretation: "Reflect on your experiences.",
    },
    {
      position: "Present",
      cardName: "The Magician",
      orientation: "Upright",
      interpretation: "Use your resources.",
    },
    {
      position: "Future",
      cardName: "The Star",
      orientation: "Reversed",
      interpretation: "Consider rebuilding hope.",
    },
  ],

  summary: "Reflection and renewal.",

  guidance: "Take one thoughtful step.",
};

function renderActions(value = reading) {
  return render(
    <ToastProvider>
      <ReadingActions reading={value} />
    </ToastProvider>,
  );
}

describe("ReadingActions", () => {
  it("renders copy and share buttons", () => {
    renderActions();

    expect(
      screen.getByRole("button", {
        name: "Copy Reading",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Share Reading",
      }),
    ).toBeInTheDocument();
  });

  it("renders nothing without a reading", () => {
    renderActions(null);

    expect(
      screen.queryByRole("button", {
        name: "Copy Reading",
      }),
    ).not.toBeInTheDocument();
  });

  it("copies the formatted reading", async () => {
    const user = userEvent.setup();

    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    renderActions();

    await user.click(
      screen.getByRole("button", {
        name: "Copy Reading",
      }),
    );

    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("A Journey of Renewal"),
    );

    expect(await screen.findByText("Reading copied")).toBeInTheDocument();
  });

  it("handles clipboard failures", async () => {
    const user = userEvent.setup();

    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new Error("Permission denied"),
    );

    renderActions();

    await user.click(
      screen.getByRole("button", {
        name: "Copy Reading",
      }),
    );

    expect(
      await screen.findByText("Unable to copy reading"),
    ).toBeInTheDocument();
  });
});
