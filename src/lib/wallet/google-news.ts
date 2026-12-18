import type { Delivery } from "@/domain/delivery";
import { buildNewsMessage, type NewsMessage } from "@/domain/google-wallet";
import { requireEnv } from "@/lib/env";
import { loyaltyObjectUrl } from "./google-api";

const HTTP_NOT_FOUND = 404;
const REQUEST_TIMEOUT_MS = 10_000;

export async function sendGoogleNews(news: NewsMessage, passId: string, accessToken: string): Promise<Delivery> {
  const objectId = `${requireEnv("GOOGLE_WALLET_ISSUER_ID")}.${passId}`;
  const response = await fetch(`${loyaltyObjectUrl(objectId)}/addMessage`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(buildNewsMessage(news)),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (response.ok) {
    return "accepted";
  }
  if (response.status === HTTP_NOT_FOUND) {
    return "skipped";
  }
  throw new Error(`Google news failed with status ${response.status}: ${await response.text()}`);
}
