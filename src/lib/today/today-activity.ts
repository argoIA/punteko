import { startOfTodayInMadrid } from "@/domain/today";
import { createOwnerClient } from "@/lib/supabase/server";

type StampRow = {
  id: string;
  created_at: string;
  pass: { id: string; stamp_count: number; customer: { name: string }; program: { stamps_required: number } };
};

type RedemptionRow = {
  id: string;
  created_at: string;
  pass: { id: string; customer: { name: string } };
  reward: { description: string };
};

type CustomerRow = {
  id: string;
  created_at: string;
  name: string;
  email: string;
};

export type ActivityEntry =
  | { kind: "stamp"; id: string; at: Date; customerName: string; stampCount: number; stampsRequired: number }
  | { kind: "redemption"; id: string; at: Date; customerName: string; rewardDescription: string }
  | { kind: "signup"; id: string; at: Date; customerName: string; email: string };

export async function listTodayActivity(): Promise<ActivityEntry[]> {
  const supabase = await createOwnerClient();
  const startOfToday = startOfTodayInMadrid(new Date()).toISOString();

  const [{ data: stamps }, { data: redemptions }, { data: customers }] = await Promise.all([
    supabase
      .from("stamp")
      .select("id, created_at, pass(id, stamp_count, customer(name), program(stamps_required))")
      .gte("created_at", startOfToday)
      .returns<StampRow[]>()
      .throwOnError(),
    supabase
      .from("redemption")
      .select("id, created_at, pass(id, customer(name)), reward(description)")
      .gte("created_at", startOfToday)
      .returns<RedemptionRow[]>()
      .throwOnError(),
    supabase
      .from("customer")
      .select("id, created_at, name, email")
      .gte("created_at", startOfToday)
      .returns<CustomerRow[]>()
      .throwOnError(),
  ]);

  const entries: ActivityEntry[] = [
    ...stamps.map((stamp) => ({
      kind: "stamp" as const,
      id: stamp.id,
      at: new Date(stamp.created_at),
      customerName: stamp.pass.customer.name,
      stampCount: stamp.pass.stamp_count,
      stampsRequired: stamp.pass.program.stamps_required,
    })),
    ...redemptions.map((redemption) => ({
      kind: "redemption" as const,
      id: redemption.id,
      at: new Date(redemption.created_at),
      customerName: redemption.pass.customer.name,
      rewardDescription: redemption.reward.description,
    })),
    ...customers.map((customer) => ({
      kind: "signup" as const,
      id: customer.id,
      at: new Date(customer.created_at),
      customerName: customer.name,
      email: customer.email,
    })),
  ];

  return entries.sort((first, second) => second.at.getTime() - first.at.getTime());
}
