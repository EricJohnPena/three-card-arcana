import { describe, expect, it, vi } from "vitest";

import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Button from "../Button";

describe("Button", () => {
  it("renders its children", () => {
    render(<Button>Draw Your Cards</Button>);

    expect(
      screen.getByRole("button", {
        name: "Draw Your Cards",
      }),
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();

    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Draw</Button>);

    await user.click(
      screen.getByRole("button", {
        name: "Draw",
      }),
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("supports the disabled state", () => {
    render(<Button disabled>Draw</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("does not invoke disabled buttons", async () => {
    const user = userEvent.setup();

    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Draw
      </Button>,
    );

    await user.click(screen.getByRole("button"));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("defaults to type button", () => {
    render(<Button>Continue</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("supports a custom button type", () => {
    render(<Button type="submit">Submit</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("supports an accessible label", () => {
    render(<Button aria-label="Open preferences">⚙</Button>);

    expect(
      screen.getByRole("button", {
        name: "Open preferences",
      }),
    ).toBeInTheDocument();
  });
});
