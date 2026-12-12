import type { Reward } from "./reward";

const STAMP_COOLDOWN_MS = 60 * 60 * 1000;
const MS_PER_MINUTE = 60 * 1000;

export class StampCooldownError extends Error {
  readonly minutesRemaining: number;
  readonly minutesSinceLastStamp: number;

  constructor(cooldownRemainingMs: number) {
    const minutesRemaining = Math.ceil(cooldownRemainingMs / MS_PER_MINUTE);
    super(`Stamp cooldown active: ${minutesRemaining} min remaining`);
    this.name = "StampCooldownError";
    this.minutesRemaining = minutesRemaining;
    this.minutesSinceLastStamp = Math.floor((STAMP_COOLDOWN_MS - cooldownRemainingMs) / MS_PER_MINUTE);
  }
}

export type ScannedAction = "stamp" | "redeem";

export class PassFullError extends Error {
  constructor() {
    super("Pass is full: redeem the reward before stamping");
    this.name = "PassFullError";
  }
}

export class NotEnoughStampsError extends Error {
  readonly stampsMissing: number;

  constructor(stampsMissing: number) {
    super(`Not enough stamps to redeem: ${stampsMissing} missing`);
    this.name = "NotEnoughStampsError";
    this.stampsMissing = stampsMissing;
  }
}

export class RewardNotInProgramError extends Error {
  constructor() {
    super("Reward does not belong to the pass program");
    this.name = "RewardNotInProgramError";
  }
}

type PassProps = {
  id: string;
  programId: string;
  stampCount: number;
  lastStampAt: Date | null;
  stampsRequired: number;
};

export class Pass {
  readonly id: string;
  readonly programId: string;
  readonly stampsRequired: number;
  #stampCount: number;
  #lastStampAt: Date | null;

  constructor({ id, programId, stampCount, lastStampAt, stampsRequired }: PassProps) {
    this.id = id;
    this.programId = programId;
    this.stampsRequired = stampsRequired;
    this.#stampCount = stampCount;
    this.#lastStampAt = lastStampAt;
  }

  get stampCount(): number {
    return this.#stampCount;
  }

  get lastStampAt(): Date | null {
    return this.#lastStampAt;
  }

  get isFull(): boolean {
    return this.#stampCount >= this.stampsRequired;
  }

  scannedAction(now: Date): ScannedAction {
    if (this.isFull) {
      return "redeem";
    }

    this.#ensureCooldownIsOver(now);
    return "stamp";
  }

  addStamp(now: Date): void {
    if (this.isFull) {
      throw new PassFullError();
    }

    this.#ensureCooldownIsOver(now);
    this.#stampCount += 1;
    this.#lastStampAt = now;
  }

  redeem(reward: Reward): void {
    if (reward.programId !== this.programId) {
      throw new RewardNotInProgramError();
    }

    if (!this.isFull) {
      throw new NotEnoughStampsError(this.stampsRequired - this.#stampCount);
    }

    this.#stampCount = 0;
  }

  #ensureCooldownIsOver(now: Date): void {
    const cooldownRemainingMs = this.#cooldownRemainingMs(now);
    if (cooldownRemainingMs > 0) {
      throw new StampCooldownError(cooldownRemainingMs);
    }
  }

  #cooldownRemainingMs(now: Date): number {
    if (this.#lastStampAt === null) {
      return 0;
    }
    return this.#lastStampAt.getTime() + STAMP_COOLDOWN_MS - now.getTime();
  }
}
