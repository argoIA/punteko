import { describe, expect, it } from "vitest";
import {
  NotEnoughStampsError,
  Pass,
  PassFullError,
  RewardNotInProgramError,
  StampCooldownError,
} from "./pass";
import type { Reward } from "./reward";

const STAMPS_REQUIRED = 8;
const PROGRAM_ID = "program-1";

const reward: Reward = { id: "reward-1", programId: PROGRAM_ID };

function at(time: string): Date {
  return new Date(`2026-12-01T${time}Z`);
}

function buildPass(stampCount: number, lastStampAt: Date | null): Pass {
  return new Pass({
    id: "pass-1",
    programId: PROGRAM_ID,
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

describe("Pass.isFull", () => {
  it("R3: is full only from N stamps", () => {
    expect(buildPass(STAMPS_REQUIRED - 1, null).isFull).toBe(false);
    expect(buildPass(STAMPS_REQUIRED, null).isFull).toBe(true);
  });
});

describe("Pass.redeem", () => {
  it("R3: accepts a redemption with exactly N stamps", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));

    pass.redeem(reward);

    expect(pass.stampCount).toBe(0);
  });

  it("R3: rejects a redemption below N stamps with the missing count", () => {
    const pass = buildPass(5, at("10:00:00"));

    const error = captureError(() => pass.redeem(reward));

    expect(error).toBeInstanceOf(NotEnoughStampsError);
    expect((error as NotEnoughStampsError).stampsMissing).toBe(3);
  });

  it("R3: rejects a reward from another program", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));
    const foreignReward: Reward = { id: "reward-2", programId: "program-2" };

    expect(() => pass.redeem(foreignReward)).toThrow(RewardNotInProgramError);
  });

  it("R3: checks the reward program before the stamp count", () => {
    const pass = buildPass(3, at("10:00:00"));
    const foreignReward: Reward = { id: "reward-2", programId: "program-2" };

    expect(() => pass.redeem(foreignReward)).toThrow(RewardNotInProgramError);
  });

  it("R3: a rejected redemption leaves the pass unchanged", () => {
    const lastStampAt = at("10:00:00");
    const pass = buildPass(5, lastStampAt);

    captureError(() => pass.redeem(reward));

    expect(pass.stampCount).toBe(5);
    expect(pass.lastStampAt).toEqual(lastStampAt);
  });

  it("R4: redeeming resets stamp_count to 0", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));

    pass.redeem(reward);

    expect(pass.stampCount).toBe(0);
  });

  it("R4: redeeming does not change last_stamp_at", () => {
    const lastStampAt = at("10:00:00");
    const pass = buildPass(STAMPS_REQUIRED, lastStampAt);

    pass.redeem(reward);

    expect(pass.lastStampAt).toEqual(lastStampAt);
  });

  it("R4: a second redemption requires reaching N again", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));

    pass.redeem(reward);

    expect(() => pass.redeem(reward)).toThrow(NotEnoughStampsError);
  });
});

describe("Pass.scannedAction", () => {
  it("R2: leads to stamp when the pass has room and no recent stamp", () => {
    const pass = buildPass(3, at("10:00:00"));

    expect(pass.scannedAction(at("11:00:00"))).toBe("stamp");
  });

  it("R3: leads to redeem when the pass is full", () => {
    const pass = buildPass(STAMPS_REQUIRED, at("10:00:00"));

    expect(pass.scannedAction(at("10:05:00"))).toBe("redeem");
  });

  it("R2: reports the cooldown when the pass was stamped within 60 min", () => {
    const pass = buildPass(3, at("10:00:00"));

    const error = captureError(() => pass.scannedAction(at("10:12:30")));

    expect(error).toBeInstanceOf(StampCooldownError);
    expect((error as StampCooldownError).minutesSinceLastStamp).toBe(12);
  });

  it("R2: scanning leaves the pass unchanged", () => {
    const pass = buildPass(3, at("10:00:00"));

    pass.scannedAction(at("11:00:00"));

    expect(pass.stampCount).toBe(3);
    expect(pass.lastStampAt).toEqual(at("10:00:00"));
  });
});
