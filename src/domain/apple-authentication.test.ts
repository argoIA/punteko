import { describe, expect, it } from "vitest";
import { isAppleAuthorization } from "./apple-authentication";

const token = "a".repeat(64);

describe("isAppleAuthorization", () => {
  it("W3: accepts the header with the token of the pass", () => {
    expect(isAppleAuthorization(`ApplePass ${token}`, token)).toBe(true);
  });

  it("W3: rejects a token of another pass", () => {
    expect(isAppleAuthorization(`ApplePass ${"b".repeat(64)}`, token)).toBe(false);
  });

  it("W3: rejects a token of a different length", () => {
    expect(isAppleAuthorization(`ApplePass ${token}0`, token)).toBe(false);
  });

  it("W3: rejects the token without the ApplePass scheme", () => {
    expect(isAppleAuthorization(token, token)).toBe(false);
  });

  it("W3: rejects a request without header", () => {
    expect(isAppleAuthorization(null, token)).toBe(false);
  });
});
