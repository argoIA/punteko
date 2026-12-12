import { Pass } from "@/domain/pass";
import { createOwnerClient } from "@/lib/supabase/server";

type CustomerRow = {
  id: string;
  name: string;
  email: string;
  marketing_consent_at: string | null;
  pass: {
    id: string;
    stamp_count: number;
    last_stamp_at: string | null;
    program: { id: string; stamps_required: number };
    redemption: { id: string }[];
  }[];
};

export type CustomerSummary = {
  id: string;
  name: string;
  email: string;
  acceptsPromotions: boolean;
  stampCount: number;
  stampsRequired: number;
  hasFullCard: boolean;
  redemptionCount: number;
};

export async function listCustomers(): Promise<CustomerSummary[]> {
  const supabase = await createOwnerClient();
  const { data } = await supabase
    .from("customer")
    .select(
      "id, name, email, marketing_consent_at, pass(id, stamp_count, last_stamp_at, program!inner(id, stamps_required), redemption(id))",
    )
    .eq("pass.program.is_default", true)
    .order("created_at", { ascending: false })
    .returns<CustomerRow[]>()
    .throwOnError();

  return data.flatMap(({ pass, ...customer }) =>
    pass.map((row) => ({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      acceptsPromotions: customer.marketing_consent_at !== null,
      stampCount: row.stamp_count,
      stampsRequired: row.program.stamps_required,
      hasFullCard: new Pass({
        id: row.id,
        programId: row.program.id,
        stampCount: row.stamp_count,
        lastStampAt: row.last_stamp_at ? new Date(row.last_stamp_at) : null,
        stampsRequired: row.program.stamps_required,
      }).isFull,
      redemptionCount: row.redemption.length,
    })),
  );
}
