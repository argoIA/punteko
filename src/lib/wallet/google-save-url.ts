import { sign } from "node:crypto";
import { buildLoyaltyClass, buildLoyaltyObject } from "@/domain/google-wallet";
import type { WalletCard } from "@/domain/wallet-card";
import { requireEnv } from "@/lib/env";

export function googleSaveUrl(card: WalletCard): string {
  const issuerId = requireEnv("GOOGLE_WALLET_ISSUER_ID");
  const jwt = signJwt({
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

function signJwt(claims: object): string {
  const privateKey = requireEnv("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY").replaceAll("\\n", "\n");
  const unsignedJwt = `${encodeSegment({ alg: "RS256", typ: "JWT" })}.${encodeSegment(claims)}`;
  const signature = sign("RSA-SHA256", Buffer.from(unsignedJwt), privateKey);

  return `${unsignedJwt}.${signature.toString("base64url")}`;
}

function encodeSegment(segment: object): string {
  return Buffer.from(JSON.stringify(segment)).toString("base64url");
}
