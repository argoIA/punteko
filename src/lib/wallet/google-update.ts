import { buildLoyaltyObjectUpdate } from "@/domain/google-wallet";
import { requireEnv } from "@/lib/env";
import { findWalletCard } from "./find-wallet-card";
import { loyaltyObjectUrl, requestAccessToken } from "./google-api";

const HTTP_NOT_FOUND = 404;

export async function updateGooglePass(passId: string): Promise<void> {
  const card = await findWalletCard(passId);
  if (!card) {
    return;
  }

  const loyaltyObject = buildLoyaltyObjectUpdate(card, requireEnv("GOOGLE_WALLET_ISSUER_ID"));
  const response = await fetch(loyaltyObjectUrl(loyaltyObject.id), {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${await requestAccessToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loyaltyObject),
  });

  if (!response.ok && response.status !== HTTP_NOT_FOUND) {
    throw new Error(`Google update failed with status ${response.status}: ${await response.text()}`);
  }
}
