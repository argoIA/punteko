import { pushAppleUpdate } from "./apple-push";
import { updateGooglePass } from "./google-update";

export async function updateWalletPass(passId: string): Promise<void> {
  const results = await Promise.allSettled([pushAppleUpdate(passId), updateGooglePass(passId)]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Wallet update failed:", result.reason);
    }
  }
}
