import { describe, it, expect, vi, beforeEach } from "vitest";

import { render, screen, act } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import AIReadingPanel from "../AIReadingPanel";

import { requestAIReading } from "../../services/aiReadingService";

vi.mock("../../services/aiReadingService", () => ({
  requestAIReading: vi.fn(),
}));

vi.mock("./AIReadingActions", () => ({
  default: () => null,
}));

const cards = [
  {
    id: "ar00",
    name: "The Fool",
    position: "Past",
    isReversed: false,
    meaning: "New beginnings.",
  },
  {
    id: "ar16",
    name: "The Tower",
    position: "Present",
    isReversed: true,
    meaning: "Resistance to change.",
  },
  {
    id: "ar17",
    name: "The Star",
    position: "Future",
    isReversed: false,
    meaning: "Hope and renewal.",
  },
];

const reading = {
  title: "A Path Toward Renewal",
  summary: "A connected interpretation.",
  guidance: "Reflect on your choices.",
  reflectionQuestion: "What matters to you?",
  category: "general",
  source: "ai",
};

function renderPanel() {
  const user = userEvent.setup();

  render(<AIReadingPanel cards={cards} />);

  return user;
}

function generateButton() {
  return screen.getByRole("button", {
    name: /generate personalized reading/i,
  });
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe("AIReadingPanel", () => {
  it("does not generate automatically", () => {
    renderPanel();

    expect(requestAIReading).not.toHaveBeenCalled();
  });

  it("displays a successful AI reading", async () => {
    vi.mocked(requestAIReading).mockResolvedValue(reading);

    const user = renderPanel();

    await user.click(generateButton());

    expect(
      await screen.findByRole("heading", {
        name: reading.title,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText(reading.summary)).toBeInTheDocument();

    expect(screen.getByText(reading.guidance)).toBeInTheDocument();

    expect(screen.getByText(reading.reflectionQuestion)).toBeInTheDocument();
  });

  it("sends the selected category and question", async () => {
    vi.mocked(requestAIReading).mockResolvedValue({
      ...reading,
      category: "career",
    });

    const user = renderPanel();

    await user.click(
      screen.getByRole("radio", {
        name: /career/i,
      }),
    );

    await user.type(screen.getByRole("textbox"), "What should I focus on?");

    await user.click(generateButton());

    expect(requestAIReading).toHaveBeenCalledWith(
      expect.objectContaining({
        category: "career",
        question: "What should I focus on?",
      }),
      expect.objectContaining({
        signal: expect.anything(),
      }),
    );
  });

  it("displays a loading skeleton", async () => {
    let resolve;

    const pending = new Promise((res) => {
      resolve = res;
    });

    vi.mocked(requestAIReading).mockReturnValue(pending);

    const user = renderPanel();

    await user.click(generateButton());

    expect(screen.getByText("Interpreting your cards")).toBeInTheDocument();

    await act(async () => {
      resolve(reading);
      await pending;
    });
  });

  it("displays an error and supports retrying", async () => {
    vi.mocked(requestAIReading)
      .mockRejectedValueOnce(new Error("AI service unavailable"))
      .mockResolvedValueOnce(reading);

    const user = renderPanel();

    await user.click(generateButton());

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "AI service unavailable",
    );

    await user.click(
      screen.getByRole("button", {
        name: /try again/i,
      }),
    );

    expect(
      await screen.findByRole("heading", {
        name: reading.title,
      }),
    ).toBeInTheDocument();

    expect(requestAIReading).toHaveBeenCalledTimes(2);
  });

  it("clears an old result when the category changes", async () => {
    vi.mocked(requestAIReading).mockResolvedValue(reading);

    const user = renderPanel();

    await user.click(generateButton());

    await screen.findByRole("heading", {
      name: reading.title,
    });

    const loveRadio = screen.getByRole("radio", {
      name: (name, element) =>
        /love/i.test(name) && element.getAttribute("value") === "love",
    });

    await user.click(loveRadio);

    expect(loveRadio).toBeChecked();

    expect(
      screen.queryByRole("heading", {
        name: reading.title,
      }),
    ).not.toBeInTheDocument();

    expect(requestAIReading).toHaveBeenCalledOnce();
  });

  it("clears an old result when the question changes", async () => {
    vi.mocked(requestAIReading).mockResolvedValue(reading);

    const user = renderPanel();

    await user.click(generateButton());

    await screen.findByRole("heading", {
      name: reading.title,
    });

    await user.type(screen.getByRole("textbox"), "New question");

    expect(
      screen.queryByRole("heading", {
        name: reading.title,
      }),
    ).not.toBeInTheDocument();
  });

  it("labels mock readings as demo interpretations", async () => {
    vi.mocked(requestAIReading).mockResolvedValue({
      ...reading,
      source: "mock",
    });

    const user = renderPanel();

    await user.click(generateButton());

    expect(await screen.findByText("Demo interpretation")).toBeInTheDocument();
  });

  it("cancels an active request", async () => {
    let resolve;

    const pending = new Promise((res) => {
      resolve = res;
    });

    vi.mocked(requestAIReading).mockReturnValue(pending);

    const user = renderPanel();

    await user.click(generateButton());

    const signal = vi.mocked(requestAIReading).mock.calls[0][1].signal;

    await user.click(
      screen.getByRole("button", {
        name: /cancel/i,
      }),
    );

    expect(signal.aborted).toBe(true);

    expect(
      screen.queryByText("Interpreting your cards"),
    ).not.toBeInTheDocument();

    await act(async () => {
      resolve(reading);
      await pending;
    });

    expect(
      screen.queryByRole("heading", {
        name: reading.title,
      }),
    ).not.toBeInTheDocument();
  });
});
