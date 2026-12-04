import { expect, it } from "vitest";
import { normalizeEmail } from "./email";

it("Email: removes spaces and lowercases it", () => {
  expect(normalizeEmail(" Lucia @Example.COM ")).toBe("lucia@example.com");
});
