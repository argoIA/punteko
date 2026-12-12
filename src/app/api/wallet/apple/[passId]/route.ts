import { notFound } from "next/navigation";
import { applePkpassResponse } from "@/lib/wallet/apple-pkpass";
import { findWalletCard } from "@/lib/wallet/find-wallet-card";
import { walletPassReadyCookieHeader } from "@/lib/wallet/wallet-pass-ready-cookie";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/wallet/apple/[passId]">,
) {
  const { passId } = await params;
  const card = await findWalletCard(passId);

  if (!card) {
    notFound();
  }

  const response = await applePkpassResponse(card);
  response.headers.set("Cache-Control", "no-store");
  response.headers.append("Set-Cookie", walletPassReadyCookieHeader);
  return response;
}
