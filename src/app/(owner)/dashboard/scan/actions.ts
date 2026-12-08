"use server";

import { notFound, redirect } from "next/navigation";
import { requireOwnerSession } from "@/lib/auth/require-owner-session";
import { findOwnerPass } from "@/lib/passes/find-owner-pass";
import { createOwnerClient } from "@/lib/supabase/server";
import { isScanAction } from "./scan-action";

const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function openScannedPass(action: unknown, qrContent: string): Promise<string> {
  await requireOwnerSession();

  if (!isScanAction(action)) {
    notFound();
  }

  if (!UUID_PATTERN.test(qrContent)) {
    return `Este QR no es una tarjeta de ${await findBusinessName()}`;
  }

  if (action === "redeem") {
    const { pass, customerName } = await findOwnerPass(qrContent);
    if (!pass.isFull) {
      return `${customerName} todavía no tiene los sellos suficientes para canjear el premio`;
    }
  }

  redirect(`/dashboard/${action}/${qrContent}`);
}

async function findBusinessName(): Promise<string> {
  const supabase = await createOwnerClient();
  const { data } = await supabase.from("business").select("name").limit(1).single<{ name: string }>().throwOnError();
  return data.name;
}
