import { Pass } from "./pass";
import type { Program } from "./program";

type CustomerProps = {
  id: string;
  passes: Pass[];
};

export class Customer {
  readonly id: string;
  #passes: Pass[];

  constructor({ id, passes }: CustomerProps) {
    this.id = id;
    this.#passes = [...passes];
  }

  enrollIn(program: Program, newPassId: string): Pass {
    const existingPass = this.#passes.find((pass) => pass.programId === program.id);
    if (existingPass) {
      return existingPass;
    }

    const newPass = new Pass({
      id: newPassId,
      programId: program.id,
      stampCount: 0,
      lastStampAt: null,
      stampsRequired: program.stampsRequired,
    });
    this.#passes.push(newPass);
    return newPass;
  }
}
