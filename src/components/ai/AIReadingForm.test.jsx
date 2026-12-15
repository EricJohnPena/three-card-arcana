import { useState } from "react";

import { describe, it, expect, vi } from "vitest";

import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import AIReadingForm from "./AIReadingForm";

function renderForm(overrides = {}) {
  const props = {
    onGenerate: vi.fn(),
    onCancel: vi.fn(),
    isLoading: false,
    hasResult: false,
    ...overrides,
  };

  function TestForm() {
    const [category, setCategory] = useState("general");

    const [question, setQuestion] = useState("");

    return (
      <AIReadingForm
        category={category}
        question={question}
        onCategoryChange={setCategory}
        onQuestionChange={setQuestion}
        {...props}
      />
    );
  }

  render(<TestForm />);

  return {
    user: userEvent.setup(),
    ...props,
  };
}

describe("AIReadingForm", () => {
  it("selects General by default", () => {
    renderForm();

    expect(
      screen.getByRole("radio", {
        name: /general/i,
      }),
    ).toBeChecked();
  });

  it("allows selecting another category", async () => {
    const { user } = renderForm();

    const career = screen.getByRole("radio", {
      name: /career/i,
    });

    await user.click(career);

    expect(career).toBeChecked();
  });

  it("updates the question character count", async () => {
    const { user } = renderForm();

    await user.type(
      screen.getByRole("textbox", {
        name: /your question/i,
      }),
      "Hello",
    );

    expect(screen.getByText("5/300")).toBeInTheDocument();
  });

  it("limits the question to 300 characters", () => {
    renderForm();

    expect(screen.getByRole("textbox")).toHaveAttribute("maxlength", "300");
  });

  it("fills the suggested question", async () => {
    const { user } = renderForm();

    await user.click(
      screen.getByRole("button", {
        name: /use suggested question/i,
      }),
    );

    expect(screen.getByRole("textbox")).toHaveValue(
      "What should I focus on right now?",
    );
  });

  it("submits without requiring a question", async () => {
    const { user, onGenerate } = renderForm();

    await user.click(
      screen.getByRole("button", {
        name: /generate personalized reading/i,
      }),
    );

    expect(onGenerate).toHaveBeenCalledOnce();
  });

  it("disables inputs during generation", () => {
    renderForm({ isLoading: true });

    expect(screen.getByRole("textbox")).toBeDisabled();

    expect(
      screen.getByRole("radio", {
        name: /general/i,
      }),
    ).toBeDisabled();

    expect(
      screen.getByRole("button", {
        name: /generating reading/i,
      }),
    ).toBeDisabled();
  });

  it("allows cancellation during generation", async () => {
    const { user, onCancel } = renderForm({
      isLoading: true,
    });

    await user.click(
      screen.getByRole("button", {
        name: /cancel/i,
      }),
    );

    expect(onCancel).toHaveBeenCalledOnce();
  });

  it("changes the button label after success", () => {
    renderForm({ hasResult: true });

    expect(
      screen.getByRole("button", {
        name: /generate another reading/i,
      }),
    ).toBeInTheDocument();
  });
});
