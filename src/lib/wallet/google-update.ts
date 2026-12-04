import { buildLoyaltyObjectUpdate } from "@/domain/google-wallet";
import { requireEnv } from "@/lib/env";
import { findWalletCard } from "./find-wallet-card";
import { signGoogleJwt } from "./google-jwt";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const LOYALTY_OBJECT_URL = "https://walletobjects.googleapis.com/walletobjects/v1/loyaltyObject";
const WALLET_SCOPE = "https://www.googleapis.com/auth/wallet_object.issuer";
const TOKEN_LIFETIME_SECONDS = 3600;
const HTTP_NOT_FOUND = 404;

export async function updateGooglePass(passId: string): Promise<void> {
  const card = await findWalletCard(passId);
  if (!card) {
    return;
  }

  const loyaltyObject = buildLoyaltyObjectUpdate(card, requireEnv("GOOGLE_WALLET_ISSUER_ID"));
  const response = await fetch(`${LOYALTY_OBJECT_URL}/${loyaltyObject.id}`, {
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

async function requestAccessToken(): Promise<string> {
  const issuedAt = Math.floor(Date.now() / 1000);
  const assertion = signGoogleJwt({
    iss: requireEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL"),
    aud: TOKEN_URL,
    scope: WALLET_SCOPE,
    iat: issuedAt,
    exp: issuedAt + TOKEN_LIFETIME_SECONDS,
  });
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!response.ok) {
    throw new Error(`Google token failed with status ${response.status}: ${await response.text()}`);
  }

  const { access_token } = await response.json();
  return access_token;
}
