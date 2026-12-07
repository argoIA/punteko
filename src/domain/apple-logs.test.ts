import { describe, expect, it } from "vitest";
import { sanitizeAppleLogs } from "./apple-logs";

describe("sanitizeAppleLogs", () => {
  it("W3: keeps the messages Apple sends", () => {
    expect(sanitizeAppleLogs({ logs: ["Pass download failed", "Token mismatch"] })).toEqual([
      "Pass download failed",
      "Token mismatch",
    ]);
  });

  it("W3: keeps at most 20 messages", () => {
    const logs = Array.from({ length: 25 }, (_, index) => `message ${index}`);

    expect(sanitizeAppleLogs({ logs })).toEqual(logs.slice(0, 20));
  });

  it("W3: cuts each message to 500 characters", () => {
    expect(sanitizeAppleLogs({ logs: ["a".repeat(600)] })).toEqual(["a".repeat(500)]);
  });

  it("W3: replaces line breaks with spaces", () => {
    expect(sanitizeAppleLogs({ logs: ["first\nsecond\r\nthird"] })).toEqual(["first second third"]);
  });

  it("W3: drops the messages that are not text", () => {
    expect(sanitizeAppleLogs({ logs: ["valid", 42, { nested: true }, null] })).toEqual(["valid"]);
  });

  it("W3: writes nothing when logs is not a list", () => {
    expect(sanitizeAppleLogs({ logs: "not a list" })).toEqual([]);
  });

  it("W3: writes nothing when the body is not an object", () => {
    expect(sanitizeAppleLogs(null)).toEqual([]);
    expect(sanitizeAppleLogs("text")).toEqual([]);
  });
});
