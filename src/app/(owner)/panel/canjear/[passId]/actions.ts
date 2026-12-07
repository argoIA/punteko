"use server";

import { after } from "next/server";
import { changedPassResult, type PassResult } from "@/components/pass-result";
import { NotEnoughStampsError } from "@/domain/pass";
import { requireOwnerSession } from "@/lib/auth/require-owner-session";
import { findOwnerPass } from "@/lib/passes/find-owner-pass";
import { createOwnerClient } from "@/lib/supabase/server";
import { updateWalletPass } from "@/lib/wallet/update-wallet-pass";

export async function redeemPass(passId: string): Promise<PassResult> {
  await requireOwnerSession();
  const { pass, customerName, reward } = await findOwnerPass(passId);
  const previousStampCount = pass.stampCount;

  try {
    pass.redeem(reward);
  } catch (error) {
    if (error instanceof NotEnoughStampsError) {
      return {
        kind: "error",
        title: `${customerName} todavía no tiene los sellos suficientes para canjear el premio`,
        customer: customerName,
        detail: `Tiene ${pass.stampCount} de ${pass.stampsRequired} sellos`,
      };
    }
    throw error;
  }

  const supabase = await createOwnerClient();
  const { data: isSaved } = await supabase
    .rpc("save_redemption", {
      redeemed_pass_id: passId,
      redeemed_reward_id: reward.id,
      previous_stamp_count: previousStampCount,
      new_stamp_count: pass.stampCount,
    })
    .throwOnError();

  if (!isSaved) {
    return changedPassResult(customerName);
  }

  after(() => updateWalletPass(passId));
  return {
    kind: "done",
    title: `${reward.description} canjeado`,
    customer: `Premio otorgado a ${customerName}`,
    detail: "Su tarjeta vuelve a 0 sellos",
  };
}
