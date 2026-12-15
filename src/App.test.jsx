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

    // Wait until the tarot deck is ready.
    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: /^draw your cards$/i,
        }),
      ).toBeEnabled();
    });

    // Verify the initial empty state.
    expect(screen.getByText("Your deck awaits")).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: /^reset reading$/i,
      }),
    ).not.toBeInTheDocument();

    // Draw three tarot cards.
    await user.click(
      screen.getByRole("button", {
        name: /^draw your cards$/i,
      }),
    );

    // Verify that a reading was successfully created.
    expect(
      await screen.findByRole("button", {
        name: /^copy reading$/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /^draw again$/i,
      }),
    ).toBeEnabled();

    expect(
      screen.getByRole("heading", {
        name: /beyond the cards/i,
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Your deck awaits")).not.toBeInTheDocument();

    const resetButton = screen.getByRole("button", {
      name: /^reset reading$/i,
    });

    expect(resetButton).toBeEnabled();

    // Reset the active reading.
    await user.click(resetButton);

    // Verify that the application returns to its initial state.
    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: /^draw your cards$/i,
        }),
      ).toBeEnabled();

      expect(
        screen.queryByRole("button", {
          name: /^reset reading$/i,
        }),
      ).not.toBeInTheDocument();

      expect(
        screen.queryByRole("button", {
          name: /^copy reading$/i,
        }),
      ).not.toBeInTheDocument();

      expect(
        screen.queryByRole("button", {
          name: /^share reading$/i,
        }),
      ).not.toBeInTheDocument();

      expect(
        screen.queryByRole("heading", {
          name: /beyond the cards/i,
        }),
      ).not.toBeInTheDocument();

      expect(
        screen.queryByRole("link", {
          name: /explore personalized ai reading/i,
        }),
      ).not.toBeInTheDocument();

      expect(screen.getByText("Your deck awaits")).toBeInTheDocument();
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
