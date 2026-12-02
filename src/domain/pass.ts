const STAMP_COOLDOWN_MS = 60 * 60 * 1000;
const MS_PER_MINUTE = 60 * 1000;

export class StampCooldownError extends Error {
  readonly minutesRemaining: number;

  constructor(minutesRemaining: number) {
    super(`Stamp cooldown active: ${minutesRemaining} min remaining`);
    this.name = "StampCooldownError";
    this.minutesRemaining = minutesRemaining;
  }
}

export class PassFullError extends Error {
  constructor() {
    super("Pass is full: redeem the reward before stamping");
    this.name = "PassFullError";
  }
}

type PassProps = {
  id: string;
  stampCount: number;
  lastStampAt: Date | null;
  stampsRequired: number;
};

export class Pass {
  readonly id: string;
  readonly stampsRequired: number;
  #stampCount: number;
  #lastStampAt: Date | null;

  constructor({ id, stampCount, lastStampAt, stampsRequired }: PassProps) {
    this.id = id;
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

  addStamp(now: Date): void {
    if (this.#isFull()) {
      throw new PassFullError();
    }

    const cooldownRemainingMs = this.#cooldownRemainingMs(now);
    if (cooldownRemainingMs > 0) {
      throw new StampCooldownError(Math.ceil(cooldownRemainingMs / MS_PER_MINUTE));
    }

    this.#stampCount += 1;
    this.#lastStampAt = now;
  }

  #isFull(): boolean {
    return this.#stampCount >= this.stampsRequired;
  }

  #cooldownRemainingMs(now: Date): number {
    if (this.#lastStampAt === null) {
      return 0;
    }
    return this.#lastStampAt.getTime() + STAMP_COOLDOWN_MS - now.getTime();
  }
}
