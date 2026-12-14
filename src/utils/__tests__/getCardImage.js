import { describe, expect, it } from "vitest";

import { getCardImage } from "../getCardImage";

describe("getCardImage", () => {
  it("returns a major arcana image path", () => {
    expect(getCardImage("ar00", "/")).toBe("/images/cards/ar00.jpg");
  });

  it("returns a minor arcana image path", () => {
    expect(getCardImage("cuac", "/")).toBe("/images/cards/cuac.jpg");
  });

  it("supports deployment subdirectories", () => {
    expect(getCardImage("ar17", "/three-card-arcana/")).toBe(
      "/three-card-arcana/images/cards/ar17.jpg",
    );
  });

  it("rejects an empty identifier", () => {
    expect(getCardImage("")).toBeNull();
  });

  it("rejects undefined identifiers", () => {
    expect(getCardImage(undefined)).toBeNull();
  });

  it("rejects non-string identifiers", () => {
    expect(getCardImage(17)).toBeNull();
  });

  it("rejects invalid path characters", () => {
    expect(getCardImage("../example")).toBeNull();
  });
});
