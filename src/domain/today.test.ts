import { describe, expect, it } from "vitest";
import { startOfTodayInMadrid, todayInMadrid } from "./today";

describe("startOfTodayInMadrid", () => {
  it("returns midnight in Madrid during winter time (UTC+1)", () => {
    expect(startOfTodayInMadrid(new Date("2026-12-05T15:30:00Z"))).toEqual(
      new Date("2026-12-04T23:00:00Z"),
    );
  });

  it("returns midnight in Madrid during summer time (UTC+2)", () => {
    expect(startOfTodayInMadrid(new Date("2026-07-10T09:00:00Z"))).toEqual(
      new Date("2026-07-09T22:00:00Z"),
    );
  });

  it("uses the Madrid date when UTC is still the previous day", () => {
    expect(startOfTodayInMadrid(new Date("2026-12-05T23:30:00Z"))).toEqual(
      new Date("2026-12-05T23:00:00Z"),
    );
  });

  it("returns the winter-time midnight on the day the clocks go forward", () => {
    expect(startOfTodayInMadrid(new Date("2026-03-29T12:00:00Z"))).toEqual(
      new Date("2026-03-28T23:00:00Z"),
    );
  });

  it("returns the summer-time midnight on the day the clocks go back", () => {
    expect(startOfTodayInMadrid(new Date("2026-10-25T12:00:00Z"))).toEqual(
      new Date("2026-10-24T22:00:00Z"),
    );
  });
});

describe("todayInMadrid", () => {
  it("returns the date in Madrid when UTC is still the previous day", () => {
    expect(todayInMadrid(new Date("2026-12-05T23:30:00Z"))).toBe("2026-12-06");
  });
});
