"use server";

import { StampCooldownError } from "@/domain/pass";
import { requireOwnerSession } from "@/lib/auth/require-owner-session";
import { tryFindOwnerPass } from "@/lib/passes/find-owner-pass";
import { createOwnerClient } from "@/lib/supabase/server";

const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export type ScanResult =
  | { kind: "valid"; customerName: string; href: string }
  | { kind: "invalid"; message: string };

export async function openScannedPass(qrContent: string): Promise<ScanResult> {
  await requireOwnerSession();

  if (!UUID_PATTERN.test(qrContent)) {
    return invalid(`Este QR no es una tarjeta de ${await findBusinessName()}`);
  }

  const ownerPass = await tryFindOwnerPass(qrContent);
  if (!ownerPass) {
    return invalid("Esta tarjeta no es de tu negocio");
  }

  const { pass, customerName } = ownerPass;
  try {
    const action = pass.scannedAction(new Date());
    return { kind: "valid", customerName, href: `/dashboard/${action}/${pass.id}` };
  } catch (error) {
    if (error instanceof StampCooldownError) {
      return invalid(`Ya sellaste a ${customerName} hace ${error.minutesSinceLastStamp} min`);
    }
    throw error;
  }
}

function invalid(message: string): ScanResult {
  return { kind: "invalid", message };
}

async function findBusinessName(): Promise<string> {
  const supabase = await createOwnerClient();
  const { data } = await supabase.from("business").select("name").limit(1).single<{ name: string }>().throwOnError();
  return data.name;
}
