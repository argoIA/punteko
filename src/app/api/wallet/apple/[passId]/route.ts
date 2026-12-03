import { notFound } from "next/navigation";
import { applePkpassResponse } from "@/lib/wallet/apple-pkpass";
import { findWalletCard } from "@/lib/wallet/find-wallet-card";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/wallet/apple/[passId]">,
) {
  const { passId } = await params;
  const card = await findWalletCard(passId);

  if (!card) {
    notFound();
  }

  return applePkpassResponse(card);
}
