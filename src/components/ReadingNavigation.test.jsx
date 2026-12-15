import { describe, it, expect } from "vitest";

import { render, screen } from "@testing-library/react";

import ReadingNavigation from "./ReadingNavigation";

describe("ReadingNavigation", () => {
  it("displays the reading-ready heading", () => {
    render(<ReadingNavigation />);

    expect(
      screen.getByRole("heading", {
        name: /your reading is ready/i,
      }),
    ).toBeInTheDocument();
  });

  it("links to the traditional reading", () => {
    render(<ReadingNavigation />);

    expect(
      screen.getByRole("link", {
        name: /traditional reading/i,
      }),
    ).toHaveAttribute("href", "#traditional-reading");
  });

  it("links to the personalized AI reading", () => {
    render(<ReadingNavigation />);

    expect(
      screen.getByRole("link", {
        name: /personalized ai reading/i,
      }),
    ).toHaveAttribute("href", "#ai-reading");
  });

  it("provides accessible reading navigation", () => {
    render(<ReadingNavigation />);

    expect(
      screen.getByRole("navigation", {
        name: /reading navigation/i,
      }),
    ).toBeInTheDocument();
  });
});
