import { describe, expect, it } from "vitest";
import { hasFailedCompletely } from "./delivery";

describe("hasFailedCompletely", () => {
  it("fails when Apple and Google reject every delivery", () => {
    expect(hasFailedCompletely(["rejected", "skipped", "rejected"])).toBe(true);
  });

  it("does not fail when at least one delivery is accepted", () => {
    expect(hasFailedCompletely(["rejected", "accepted"])).toBe(false);
  });

  it("does not fail when no customer has saved the card", () => {
    expect(hasFailedCompletely(["skipped", "skipped"])).toBe(false);
  });
});
