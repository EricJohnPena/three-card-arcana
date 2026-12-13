import { describe, expect, it } from "vitest";

import { interpretCard } from "../interpretCard";

const card = {
  id: "ar00",
  name: "The Fool",
  meaning: "New beginnings and adventure.",
  isReversed: false,
};

describe("interpretCard", () => {
  it.each([
    ["Past", "Lessons from the Past"],
    ["Present", "Your Present Situation"],
    ["Future", "Possibilities Ahead"],
  ])("generates the correct heading for %s", (position, heading) => {
    const result = interpretCard(card, position);

    expect(result.heading).toBe(heading);
    expect(result.position).toBe(position);
  });

  it("includes the card name and meaning", () => {
    const result = interpretCard(card, "Past");

    expect(result.interpretation).toContain("The Fool");

    expect(result.interpretation).toContain(card.meaning);
  });

  it("recognizes reversed cards", () => {
    const result = interpretCard(
      {
        ...card,
        isReversed: true,
        meaning: "Hesitation and uncertainty.",
      },
      "Present",
    );

    expect(result.orientation).toBe("reversed");

    expect(result.interpretation).toContain("Hesitation and uncertainty.");
  });

  it("handles missing meanings", () => {
    const result = interpretCard(
      {
        ...card,
        meaning: "",
      },
      "Future",
    );

    expect(result.meaning).toBe("No card meaning is currently available.");
  });

  it("rejects invalid positions", () => {
    expect(() => interpretCard(card, "Invalid")).toThrow(
      "Invalid reading position",
    );
  });
});
