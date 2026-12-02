import { describe, expect, it } from "vitest";
import { Pass, PassFullError, StampCooldownError } from "./pass";

const STAMPS_REQUIRED = 8;

function at(time: string): Date {
  return new Date(`2026-12-01T${time}Z`);
}

function buildPass(stampCount: number, lastStampAt: Date | null): Pass {
  return new Pass({
    id: "pass-1",
    stampCount,
    lastStampAt,
    stampsRequired: STAMPS_REQUIRED,
  });
}

function captureError(action: () => void): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }
  throw new Error("Expected action to throw");
}

describe("Pass.addStamp", () => {
  it("R2: accepts the first stamp when last_stamp_at is null", () => {
    const pass = buildPass(0, null);

    pass.addStamp(at("10:00:00"));

    expect(pass.stampCount).toBe(1);
  });

  it("R2: rejects a second stamp within 60 min", () => {
    const pass = buildPass(3, at("10:00:00"));

    const error = captureError(() => pass.addStamp(at("10:59:00")));

    expect(error).toBeInstanceOf(StampCooldownError);
    expect((error as StampCooldownError).minutesRemaining).toBe(1);
  });

  it("R2: accepts a stamp exactly 60 min after the last one", () => {
    const pass = buildPass(3, at("10:00:00"));

    pass.addStamp(at("11:00:00"));

    expect(pass.stampCount).toBe(4);
  });

  it("R2: rounds remaining minutes up", () => {
    const pass = buildPass(3, at("10:00:00"));

    const almostImmediate = captureError(() => pass.addStamp(at("10:00:30")));
    const almostDone = captureError(() => pass.addStamp(at("10:59:01")));

    expect((almostImmediate as StampCooldownError).minutesRemaining).toBe(60);
    expect((almostDone as StampCooldownError).minutesRemaining).toBe(1);
  });

  it("R2: accepting increments stamp_count and sets last_stamp_at to now", () => {
    const pass = buildPass(3, at("09:00:00"));
    const now = at("10:30:00");

    pass.addStamp(now);

    expect(pass.stampCount).toBe(4);
    expect(pass.lastStampAt).toEqual(now);
  });

  it("R2: accepts the stamp that completes the pass", () => {
    const pass = buildPass(STAMPS_REQUIRED - 1, at("09:00:00"));

    pass.addStamp(at("10:00:00"));

    expect(pass.stampCount).toBe(STAMPS_REQUIRED);
  });

  it("R2: rejects a stamp on a full pass", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));

    expect(() => pass.addStamp(at("12:00:00"))).toThrow(PassFullError);
  });

  it("R2: checks a full pass before the cooldown", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));

    expect(() => pass.addStamp(at("10:10:00"))).toThrow(PassFullError);
  });

  it("R2: a rejected stamp leaves the pass unchanged", () => {
    const lastStampAt = at("10:00:00");
    const pass = buildPass(3, lastStampAt);

    captureError(() => pass.addStamp(at("10:30:00")));

    expect(pass.stampCount).toBe(3);
    expect(pass.lastStampAt).toEqual(lastStampAt);
  });
});
