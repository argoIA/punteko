import { notFound, redirect } from "next/navigation";
import { findWalletCard } from "@/lib/wallet/find-wallet-card";
import { googleSaveUrl } from "@/lib/wallet/google-save-url";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/wallet/google/[passId]">,
) {
  const { passId } = await params;
  const card = await findWalletCard(passId);

  if (!card) {
    notFound();
  }

  redirect(googleSaveUrl(card));
}
