// @vitest-environment node

import { describe, it, expect } from "vitest";

import { getClientIdentifier } from "../utils/getClientIdentifier.js";

const options = {
  environment: "production",
  secret: "a".repeat(64),
};

function createRequest(ip) {
  return new Request("https://example.com/api/generate-reading", {
    headers: ip ? { "x-forwarded-for": ip } : {},
  });
}

describe("getClientIdentifier", () => {
  it("generates a pseudonymous identifier", () => {
    const identifier = getClientIdentifier(
      createRequest("203.0.113.10"),
      options,
    );

    expect(identifier).toMatch(/^[a-f0-9]{64}$/);
  });

  it("returns the same identifier for the same IP", () => {
    const request = createRequest("203.0.113.10");

    expect(getClientIdentifier(request, options)).toBe(
      getClientIdentifier(request, options),
    );
  });

  it("returns different identifiers for different IPs", () => {
    expect(
      getClientIdentifier(createRequest("203.0.113.10"), options),
    ).not.toBe(getClientIdentifier(createRequest("203.0.113.11"), options));
  });

  it("supports IPv6 addresses", () => {
    expect(getClientIdentifier(createRequest("2001:db8::1"), options)).toMatch(
      /^[a-f0-9]{64}$/,
    );
  });

  it("rejects missing production IP addresses", () => {
    expect(() => getClientIdentifier(createRequest(), options)).toThrow();
  });

  it("rejects invalid IP addresses", () => {
    expect(() =>
      getClientIdentifier(createRequest("invalid-ip"), options),
    ).toThrow();
  });

  it("rejects missing secrets", () => {
    expect(() =>
      getClientIdentifier(createRequest("203.0.113.10"), {
        ...options,
        secret: "",
      }),
    ).toThrow();
  });

  it("supports local development", () => {
    expect(
      getClientIdentifier(createRequest(), {
        ...options,
        environment: "development",
      }),
    ).toMatch(/^[a-f0-9]{64}$/);
  });
});
