import { buildLoyaltyClass, buildLoyaltyObject } from "@/domain/google-wallet";
import type { WalletCard } from "@/domain/wallet-card";
import { requireEnv } from "@/lib/env";
import { signGoogleJwt } from "./google-jwt";

export function googleSaveUrl(card: WalletCard): string {
  const issuerId = requireEnv("GOOGLE_WALLET_ISSUER_ID");
  const jwt = signGoogleJwt({
    iss: requireEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL"),
    aud: "google",
    typ: "savetowallet",
    iat: Math.floor(Date.now() / 1000),
    origins: [requireEnv("APP_URL")],
    payload: {
      loyaltyClasses: [buildLoyaltyClass(card, issuerId)],
      loyaltyObjects: [buildLoyaltyObject(card, issuerId)],
    },
  });

  return `https://pay.google.com/gp/v/save/${jwt}`;
}
