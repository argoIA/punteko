import { createHmac } from "node:crypto";
import { requireEnv } from "@/lib/env";

export function appleAuthToken(passId: string): string {
  return createHmac("sha256", requireEnv("APPLE_AUTH_TOKEN_SECRET")).update(passId).digest("hex");
}
