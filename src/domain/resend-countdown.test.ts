import { expect, it } from "vitest";
import { secondsUntilResend } from "./resend-countdown";

const sentAt = new Date("2026-12-08T10:00:00Z");

it("Resend: waits 60 seconds right after sending a code", () => {
  expect(secondsUntilResend(sentAt, sentAt)).toBe(60);
});

it("Resend: counts down whole seconds, rounding up", () => {
  expect(secondsUntilResend(sentAt, new Date("2026-12-08T10:00:01.200Z"))).toBe(59);
  expect(secondsUntilResend(sentAt, new Date("2026-12-08T10:00:59.900Z"))).toBe(1);
});

it("Resend: allows resending once the minute has passed", () => {
  expect(secondsUntilResend(sentAt, new Date("2026-12-08T10:01:00Z"))).toBe(0);
  expect(secondsUntilResend(sentAt, new Date("2026-12-08T10:05:00Z"))).toBe(0);
});
