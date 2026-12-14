import { describe, expect, it, vi } from "vitest";

import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import ReadingControls from "../ReadingControls";

function renderControls(overrides = {}) {
  const props = {
    hasReading: false,
    canDraw: true,
    isLoading: false,
    onDraw: vi.fn(),
    onReset: vi.fn(),

    ...overrides,
  };

  render(<ReadingControls {...props} />);

  return props;
}

describe("ReadingControls", () => {
  it("displays the initial draw button", () => {
    renderControls();

    expect(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    ).toBeEnabled();
  });

  it("disables reset before drawing", () => {
    renderControls();

    expect(
      screen.getByRole("button", {
        name: "Reset Reading",
      }),
    ).toBeDisabled();
  });

  it("changes the label after drawing", () => {
    renderControls({
      hasReading: true,
    });

    expect(
      screen.getByRole("button", {
        name: "Draw Again",
      }),
    ).toBeInTheDocument();
  });

  it("enables reset when a reading exists", () => {
    renderControls({
      hasReading: true,
    });

    expect(
      screen.getByRole("button", {
        name: "Reset Reading",
      }),
    ).toBeEnabled();
  });

  it("disables drawing during loading", () => {
    renderControls({
      isLoading: true,
      canDraw: false,
    });

    expect(
      screen.getByRole("button", {
        name: "Preparing Deck...",
      }),
    ).toBeDisabled();
  });

  it("calls onDraw when drawing", async () => {
    const user = userEvent.setup();

    const props = renderControls();

    await user.click(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    );

    expect(props.onDraw).toHaveBeenCalledTimes(1);
  });

  it("calls onReset when resetting", async () => {
    const user = userEvent.setup();

    const props = renderControls({
      hasReading: true,
    });

    await user.click(
      screen.getByRole("button", {
        name: "Reset Reading",
      }),
    );

    expect(props.onReset).toHaveBeenCalledTimes(1);
  });
});
