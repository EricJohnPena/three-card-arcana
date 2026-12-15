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
        name: /^draw your cards$/i,
      }),
    ).toBeEnabled();
  });

  it("hides reset before drawing", () => {
    renderControls();

    expect(
      screen.queryByRole("button", {
        name: /^reset reading$/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("changes the label after drawing", () => {
    renderControls({
      hasReading: true,
    });

    expect(
      screen.getByRole("button", {
        name: /^draw again$/i,
      }),
    ).toBeInTheDocument();
  });

  it("enables reset when a reading exists", () => {
    renderControls({
      hasReading: true,
    });

    expect(
      screen.getByRole("button", {
        name: /^reset reading$/i,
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
        name: /^preparing deck\.\.\.$/i,
      }),
    ).toBeDisabled();
  });

  it("hides reset during loading when no reading exists", () => {
    renderControls({
      hasReading: false,
      isLoading: true,
      canDraw: false,
    });

    expect(
      screen.queryByRole("button", {
        name: /^reset reading$/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("disables reset during loading when a reading exists", () => {
    renderControls({
      hasReading: true,
      isLoading: true,
      canDraw: false,
    });

    expect(
      screen.getByRole("button", {
        name: /^reset reading$/i,
      }),
    ).toBeDisabled();
  });

  it("calls onDraw when drawing", async () => {
    const user = userEvent.setup();

    const props = renderControls();

    await user.click(
      screen.getByRole("button", {
        name: /^draw your cards$/i,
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
        name: /^reset reading$/i,
      }),
    );

    expect(props.onReset).toHaveBeenCalledTimes(1);
  });
});
