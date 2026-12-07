"use server";

import { after } from "next/server";
import { changedPassResult, type PassResult } from "@/components/pass-result";
import { PassFullError, StampCooldownError } from "@/domain/pass";
import { requireOwnerSession } from "@/lib/auth/require-owner-session";
import { findOwnerPass, type OwnerPass } from "@/lib/passes/find-owner-pass";
import { createOwnerClient } from "@/lib/supabase/server";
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

  const supabase = await createOwnerClient();
  const { data: isSaved } = await supabase
    .rpc("save_stamp", {
      stamped_pass_id: passId,
      previous_stamp_count: previousStampCount,
      new_stamp_count: pass.stampCount,
      stamped_at: now.toISOString(),
    })
    .throwOnError();

  if (!isSaved) {
    return changedPassResult(customerName);
  }

  after(() => updateWalletPass(passId));
  return acceptedStamp(ownerPass);
}

function acceptedStamp({ pass, customerName, reward }: OwnerPass): PassResult {
  if (pass.isFull) {
    return {
      kind: "full",
      title: "¡Tarjeta completa!",
      customer: customerName,
      detail: `La próxima vez puede canjear ${reward.description}`,
    };
  }

  return {
    kind: "done",
    title: "Sello añadido",
    customer: customerName,
    detail: `Ahora tiene ${pass.stampCount} de ${pass.stampsRequired} sellos`,
  };
}

function rejectedStamp(error: unknown, { pass, customerName }: OwnerPass): PassResult {
  if (error instanceof StampCooldownError && pass.lastStampAt) {
    return {
      kind: "error",
      title: "Ya sellaste esta tarjeta hace poco",
      customer: customerName,
      detail: `Último sello: ${dateTimeFormat.format(pass.lastStampAt)}`,
    };
  }

  if (error instanceof PassFullError) {
    return {
      kind: "full",
      title: "Esta tarjeta ya está completa",
      customer: `${customerName} tiene ${pass.stampCount} de ${pass.stampsRequired} sellos`,
      detail: "El siguiente paso es canjear el premio",
      offer: { label: "Canjear premio", href: `/panel/canjear/${pass.id}` },
    };
  }

  throw error;
}
