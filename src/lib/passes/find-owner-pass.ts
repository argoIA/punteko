import { notFound } from "next/navigation";
import { Pass } from "@/domain/pass";
import type { Reward } from "@/domain/reward";
import { createOwnerClient } from "@/lib/supabase/server";

const INVALID_UUID = "22P02";

type PassRow = {
  id: string;
  stamp_count: number;
  last_stamp_at: string | null;
  customer: { name: string };
  program: {
    id: string;
    stamps_required: number;
    reward: [{ id: string; description: string }];
  };
};

export type OwnerPass = {
  pass: Pass;
  customerName: string;
  reward: Reward & { description: string };
};

export async function findOwnerPass(passId: string): Promise<OwnerPass> {
  const ownerPass = await tryFindOwnerPass(passId);
  if (!ownerPass) {
    notFound();
  }
  return ownerPass;
}

export async function tryFindOwnerPass(passId: string): Promise<OwnerPass | null> {
  const supabase = await createOwnerClient();
  const { data, error } = await supabase
    .from("pass")
    .select("id, stamp_count, last_stamp_at, customer(name), program(id, stamps_required, reward(id, description))")
    .eq("id", passId)
    .order("created_at", { referencedTable: "program.reward" })
    .limit(1, { referencedTable: "program.reward" })
    .maybeSingle<PassRow>();

  if (error && error.code !== INVALID_UUID) {
    throw error;
  }

  if (!data) {
    return null;
  }

  const { program, customer } = data;
  return {
    pass: new Pass({
      id: data.id,
      programId: program.id,
      stampCount: data.stamp_count,
      lastStampAt: data.last_stamp_at ? new Date(data.last_stamp_at) : null,
      stampsRequired: program.stamps_required,
    }),
    customerName: customer.name,
    reward: { ...program.reward[0], programId: program.id },
  };
}
