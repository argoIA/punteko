import { createOwnerClient } from "@/lib/supabase/server";

type CustomerRow = {
  id: string;
  name: string;
  email: string;
  marketing_consent_at: string | null;
  pass: { stamp_count: number; program: { stamps_required: number }; redemption: { id: string }[] }[];
};

export type CustomerSummary = {
  id: string;
  name: string;
  email: string;
  acceptsPromotions: boolean;
  stampCount: number;
  stampsRequired: number;
  redemptionCount: number;
};

export async function listCustomers(): Promise<CustomerSummary[]> {
  const supabase = await createOwnerClient();
  const { data } = await supabase
    .from("customer")
    .select("id, name, email, marketing_consent_at, pass(stamp_count, program!inner(stamps_required), redemption(id))")
    .eq("pass.program.is_default", true)
    .order("created_at", { ascending: false })
    .returns<CustomerRow[]>()
    .throwOnError();

  return data.flatMap(({ pass, ...customer }) =>
    pass.map(({ stamp_count, program, redemption }) => ({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      acceptsPromotions: customer.marketing_consent_at !== null,
      stampCount: stamp_count,
      stampsRequired: program.stamps_required,
      redemptionCount: redemption.length,
    })),
  );
}
