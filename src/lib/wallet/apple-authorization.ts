import { isAppleAuthorization } from "@/domain/apple-authentication";
import type { WalletCard } from "@/domain/wallet-card";
import { requireEnv } from "@/lib/env";
import { appleAuthToken } from "./apple-auth-token";
import { findWalletCard } from "./find-wallet-card";

type PassParams = {
  passTypeId: string;
  serial: string;
};

export async function authorizeAppleDevice(
  request: Request,
  { passTypeId, serial }: PassParams,
): Promise<WalletCard | Response> {
  if (!isOurPassType(passTypeId)) {
    return new Response(null, { status: 404 });
  }

  const card = await findWalletCard(serial);
  const authorization = request.headers.get("Authorization");

  if (!card || !isAppleAuthorization(authorization, appleAuthToken(card.passId))) {
    return new Response(null, { status: 401 });
  }

  return card;
}

export function isOurPassType(passTypeId: string): boolean {
  return passTypeId === requireEnv("APPLE_PASS_TYPE_ID");
}
