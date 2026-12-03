import { describe, expect, it } from "vitest";
import { isUnchangedSince, listUpdatedPasses } from "./apple-updates";

const older = { passId: "older", updatedAt: new Date("2026-12-01T10:00:00.250Z") };
const newer = { passId: "newer", updatedAt: new Date("2026-12-02T10:00:00.500Z") };

describe("listUpdatedPasses", () => {
  it("W3: lists every pass when the device sends no tag", () => {
    expect(listUpdatedPasses([older, newer], null)).toEqual({
      serialNumbers: ["older", "newer"],
      lastUpdated: String(newer.updatedAt.getTime()),
    });
  });

  it("W3: lists only the passes updated after the tag", () => {
    const tag = String(older.updatedAt.getTime());

    expect(listUpdatedPasses([older, newer], tag)?.serialNumbers).toEqual(["newer"]);
  });

  it("W3: returns nothing when no pass changed after the last tag", () => {
    const tag = String(newer.updatedAt.getTime());

    expect(listUpdatedPasses([older, newer], tag)).toBeNull();
  });

  it("W3: returns nothing when the device has no passes", () => {
    expect(listUpdatedPasses([], null)).toBeNull();
  });
});

describe("isUnchangedSince", () => {
  it("W3: is unchanged when the device has the current version", () => {
    expect(isUnchangedSince(newer.updatedAt, newer.updatedAt.toUTCString())).toBe(true);
  });

  it("W3: has changed when the device has an older version", () => {
    expect(isUnchangedSince(newer.updatedAt, older.updatedAt.toUTCString())).toBe(false);
  });

  it("W3: has changed when the device sends no date", () => {
    expect(isUnchangedSince(newer.updatedAt, null)).toBe(false);
  });
});
