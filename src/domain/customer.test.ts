import { describe, expect, it } from "vitest";
import { Customer } from "./customer";
import { Pass } from "./pass";
import type { Program } from "./program";

const program: Program = { id: "program-1", stampsRequired: 8 };
const otherProgram: Program = { id: "program-2", stampsRequired: 10 };
const lastStampAt = new Date("2026-12-01T10:00:00Z");

function buildExistingPass(): Pass {
  return new Pass({
    id: "existing-pass",
    programId: program.id,
    stampCount: 3,
    lastStampAt,
    stampsRequired: program.stampsRequired,
  });
}

describe("Customer.enrollIn", () => {
  it("R5: creates a pass with 0 stamps when the customer has none in the program", () => {
    const customer = new Customer({ id: "customer-1", passes: [] });

    const pass = customer.enrollIn(program, "new-pass");

    expect(pass.id).toBe("new-pass");
    expect(pass.programId).toBe(program.id);
    expect(pass.stampsRequired).toBe(program.stampsRequired);
    expect(pass.stampCount).toBe(0);
    expect(pass.lastStampAt).toBeNull();
  });

  it("R5: reuses the existing pass instead of creating another", () => {
    const existingPass = buildExistingPass();
    const customer = new Customer({ id: "customer-1", passes: [existingPass] });

    const pass = customer.enrollIn(program, "new-pass");

    expect(pass).toBe(existingPass);
  });

  it("R5: keeps the stamps and last stamp of the reused pass", () => {
    const customer = new Customer({ id: "customer-1", passes: [buildExistingPass()] });

    const pass = customer.enrollIn(program, "new-pass");

    expect(pass.stampCount).toBe(3);
    expect(pass.lastStampAt).toEqual(lastStampAt);
  });

  it("R5: reuses the pass created by a previous enrollment", () => {
    const customer = new Customer({ id: "customer-1", passes: [] });

    const firstPass = customer.enrollIn(program, "first-pass");
    const secondPass = customer.enrollIn(program, "second-pass");

    expect(secondPass).toBe(firstPass);
  });

  it("R5: creates a separate pass for a different program", () => {
    const customer = new Customer({ id: "customer-1", passes: [buildExistingPass()] });

    const pass = customer.enrollIn(otherProgram, "new-pass");

    expect(pass.id).toBe("new-pass");
    expect(pass.programId).toBe(otherProgram.id);
    expect(pass.stampCount).toBe(0);
  });
});
