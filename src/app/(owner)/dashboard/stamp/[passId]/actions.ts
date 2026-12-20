"use server";

import { after } from "next/server";
import { changedPassResult, type PassResult } from "@/components/pass/pass-result";
import { PassFullError, StampCooldownError } from "@/domain/pass";
import { requireOwnerSession } from "@/lib/auth/require-owner-session";
import { findOwnerPass, type OwnerPass } from "@/lib/passes/find-owner-pass";
import { createAdminClient } from "@/lib/supabase/admin";
import { updateWalletPass } from "@/lib/wallet/update-wallet-pass";

const dateTimeFormat = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});

export async function stampPass(passId: string): Promise<PassResult> {
  await requireOwnerSession();
  const ownerPass = await findOwnerPass(passId);
  const { pass, customerName } = ownerPass;
  const previousStampCount = pass.stampCount;
  const now = new Date();

  try {
    pass.addStamp(now);
  } catch (error) {
    return rejectedStamp(error, ownerPass);
  }

  const supabase = createAdminClient();
  const { data: isSaved } = await supabase
    .rpc("save_stamp", {
      stamped_pass_id: passId,
      previous_stamp_count: previousStampCount,
      new_stamp_count: pass.stampCount,
      stamped_at: now.toISOString(),
    })
    .throwOnError();

  if (!isSaved) {
    return changedPassResult(`No se ha podido sellar la tarjeta de ${customerName}`);
  }

  after(() => updateWalletPass(passId));
  return acceptedStamp(ownerPass);
}

function acceptedStamp({ pass, customerName, reward }: OwnerPass): PassResult {
  const stamps = { count: pass.stampCount, required: pass.stampsRequired };

  if (pass.isFull) {
    return {
      variant: "reward",
      title: `¡Tarjeta completa, ${customerName}!`,
      detail: `La próxima vez que venga puede canjear ${reward.description}.`,
      stamps,
    };
  }

  return {
    variant: "success",
    title: `Sello añadido a ${customerName}`,
    detail: `Ahora tiene ${pass.stampCount} de ${pass.stampsRequired} sellos.`,
    stamps,
  };
}

function rejectedStamp(error: unknown, { pass, customerName }: OwnerPass): PassResult {
  if (error instanceof StampCooldownError && pass.lastStampAt) {
    return {
      variant: "danger",
      title: `Ya sellaste a ${customerName} hace ${error.minutesSinceLastStamp} min`,
      detail: `Último sello: ${dateTimeFormat.format(pass.lastStampAt)}.`,
    };
  }

  if (error instanceof PassFullError) {
    return {
      variant: "reward",
      title: "Esta tarjeta ya está completa",
      detail: `${customerName} tiene ${pass.stampCount} de ${pass.stampsRequired} sellos. El siguiente paso es canjear el premio.`,
      offer: { label: "Canjear premio", href: `/dashboard/redeem/${pass.id}` },
    };
  }

  throw error;
}
