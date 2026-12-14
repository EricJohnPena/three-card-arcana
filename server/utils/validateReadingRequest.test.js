import { describe, it, expect } from "vitest";

import { validateReadingRequest } from "./validateReadingRequest.js";

function createValidRequest() {
  return {
    category: "general",
    question: "",

    cards: [
      {
        id: "ar00",
        name: "The Fool",
        position: "Past",
        orientation: "upright",
        meaning: "New beginnings.",
      },
      {
        id: "ar16",
        name: "The Tower",
        position: "Present",
        orientation: "reversed",
        meaning: "Resistance to change.",
      },
      {
        id: "ar17",
        name: "The Star",
        position: "Future",
        orientation: "upright",
        meaning: "Hope and renewal.",
      },
    ],
  };
}

describe("validateReadingRequest", () => {
  it("accepts a valid reading request", () => {
    const result = validateReadingRequest(createValidRequest());

    expect(result.valid).toBe(true);
    expect(result.data.cards).toHaveLength(3);
  });

  it("rejects a null request", () => {
    expect(validateReadingRequest(null).valid).toBe(false);
  });

  it("rejects an invalid category", () => {
    const request = createValidRequest();
    request.category = "unknown";

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("rejects questions exceeding 300 characters", () => {
    const request = createValidRequest();
    request.question = "a".repeat(301);

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("accepts questions with exactly 300 characters", () => {
    const request = createValidRequest();
    request.question = "a".repeat(300);

    expect(validateReadingRequest(request).valid).toBe(true);
  });

  it("accepts an omitted question", () => {
    const request = createValidRequest();
    delete request.question;

    const result = validateReadingRequest(request);

    expect(result.valid).toBe(true);
    expect(result.data.question).toBe("");
  });

  it("rejects fewer than three cards", () => {
    const request = createValidRequest();
    request.cards.pop();

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("rejects duplicate card IDs", () => {
    const request = createValidRequest();
    request.cards[1].id = request.cards[0].id;

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("rejects invalid card orientations", () => {
    const request = createValidRequest();
    request.cards[0].orientation = "sideways";

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("rejects incorrect card positions", () => {
    const request = createValidRequest();
    request.cards[0].position = "Future";

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("rejects empty card names", () => {
    const request = createValidRequest();
    request.cards[0].name = "   ";

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("rejects empty card meanings", () => {
    const request = createValidRequest();
    request.cards[0].meaning = "";

    expect(validateReadingRequest(request).valid).toBe(false);
  });

  it("trims question whitespace", () => {
    const request = createValidRequest();
    request.question = "  What should I reflect on?  ";

    const result = validateReadingRequest(request);

    expect(result.data.question).toBe("What should I reflect on?");
  });

  it("removes unexpected request properties", () => {
    const request = createValidRequest();
    request.unexpected = "extra value";
    request.cards[0].unexpected = "extra value";

    const result = validateReadingRequest(request);

    expect(result.data).not.toHaveProperty("unexpected");

    expect(result.data.cards[0]).not.toHaveProperty("unexpected");
  });
});
