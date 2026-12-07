import { timingSafeEqual } from "node:crypto";

export function isAppleAuthorization(header: string | null, expectedToken: string): boolean {
  const received = Buffer.from(header ?? "");
  const expected = Buffer.from(`ApplePass ${expectedToken}`);
  return received.length === expected.length && timingSafeEqual(received, expected);
}
