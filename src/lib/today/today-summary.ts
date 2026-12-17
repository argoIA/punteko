import { startOfTodayInMadrid } from "@/domain/today";
import { createOwnerClient } from "@/lib/supabase/server";

export type TodayCount = {
  count: number;
  lastAt: Date | null;
};

export type TodaySummary = {
  stamps: TodayCount;
  redemptions: TodayCount;
  newCustomers: TodayCount;
  readyToRedeem: number;
  totalCustomers: number;
};

export async function getTodaySummary(): Promise<TodaySummary> {
  const supabase = await createOwnerClient();
  const startOfToday = startOfTodayInMadrid(new Date()).toISOString();
  const countSinceStartOfToday = async (table: "stamp" | "redemption" | "customer"): Promise<TodayCount> => {
    const { data, count } = await supabase
      .from(table)
      .select("created_at", { count: "exact" })
      .gte("created_at", startOfToday)
      .order("created_at", { ascending: false })
      .limit(1)
      .returns<{ created_at: string }[]>()
      .throwOnError();
    return { count: count ?? 0, lastAt: data[0] ? new Date(data[0].created_at) : null };
  };
  const countFullPasses = async (): Promise<number> => {
    const { data: program } = await supabase
      .from("program")
      .select("id, stamps_required")
      .eq("is_default", true)
      .maybeSingle()
      .throwOnError();
    if (!program) {
      return 0;
    }
    const { count } = await supabase
      .from("pass")
      .select("id", { count: "exact", head: true })
      .eq("program_id", program.id)
      .gte("stamp_count", program.stamps_required)
      .throwOnError();
    return count ?? 0;
  };

  const [stamps, redemptions, newCustomers, readyToRedeem, { count: totalCustomers }] = await Promise.all([
    countSinceStartOfToday("stamp"),
    countSinceStartOfToday("redemption"),
    countSinceStartOfToday("customer"),
    countFullPasses(),
    supabase.from("customer").select("id", { count: "exact", head: true }).throwOnError(),
  ]);

  return { stamps, redemptions, newCustomers, readyToRedeem, totalCustomers: totalCustomers ?? 0 };
}
