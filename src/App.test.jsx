import { beforeEach, describe, expect, it, vi } from "vitest";

import { screen, waitFor } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import App from "./App";

import { renderWithProviders } from "./test/renderWithProviders";

import { createMockApiResponse } from "./test/fixtures";

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,

      json: async () => createMockApiResponse(),
    }),
  );
});

describe("Three-Card Arcana", () => {
  it("loads the tarot deck", async () => {
    renderWithProviders(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Draw Your Cards",
        }),
      ).toBeEnabled();
    });
  });

  it("generates a reading when drawing cards", async () => {
    const user = userEvent.setup();

    renderWithProviders(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Draw Your Cards",
        }),
      ).toBeEnabled();
    });

    await user.click(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    );

    expect(
      await screen.findByRole("button", {
        name: "Draw Again",
      }),
    ).toBeInTheDocument();

    expect(
      await screen.findByRole("button", {
        name: "Copy Reading",
      }),
    ).toBeInTheDocument();
  });

  it("resets an existing reading", async () => {
    const user = userEvent.setup();

    renderWithProviders(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Draw Your Cards",
        }),
      ).toBeEnabled();
    });

    await user.click(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    );

    // Verify that a reading was successfully created.
    expect(
      await screen.findByRole("button", {
        name: "Copy Reading",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Draw Again",
      }),
    ).toBeEnabled();

    const resetButton = screen.getByRole("button", {
      name: "Reset Reading",
    });

    expect(resetButton).toBeEnabled();

    // Reset the active reading.
    await user.click(resetButton);

    // Verify that the application returns to its initial state.
    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Draw Your Cards",
        }),
      ).toBeEnabled();

      expect(
        screen.getByRole("button", {
          name: "Reset Reading",
        }),
      ).toBeDisabled();

      expect(
        screen.queryByRole("button", {
          name: "Copy Reading",
        }),
      ).not.toBeInTheDocument();

      expect(
        screen.queryByRole("button", {
          name: "Share Reading",
        }),
      ).not.toBeInTheDocument();

      expect(
        screen.queryByRole("heading", {
          name: "AI-enhanced reading",
        }),
      ).not.toBeInTheDocument();
    });
  });

  it("does not fetch the deck again when drawing", async () => {
    const user = userEvent.setup();

    renderWithProviders(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Draw Your Cards",
        }),
      ).toBeEnabled();
    });

    const initialRequestCount = fetch.mock.calls.length;

    await user.click(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    );

    await user.click(
      await screen.findByRole("button", {
        name: "Draw Again",
      }),
    );

    expect(fetch).toHaveBeenCalledTimes(initialRequestCount);
  });

  it("restores the active reading after remounting", async () => {
    const user = userEvent.setup();

    const { unmount } = renderWithProviders(<App />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Draw Your Cards",
        }),
      ).toBeEnabled();
    });

    await user.click(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    );

    expect(
      await screen.findByRole("button", {
        name: "Copy Reading",
      }),
    ).toBeInTheDocument();

    unmount();

    renderWithProviders(<App />);

    expect(
      await screen.findByRole("button", {
        name: "Copy Reading",
      }),
    ).toBeInTheDocument();

    expect(
      await screen.findByRole("button", {
        name: "Draw Again",
      }),
    ).toBeInTheDocument();
  });
});
