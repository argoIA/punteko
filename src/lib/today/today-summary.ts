import { Pass } from "@/domain/pass";
import { startOfTodayInMadrid } from "@/domain/today";
import { createOwnerClient } from "@/lib/supabase/server";

type PassRow = {
  id: string;
  stamp_count: number;
  last_stamp_at: string | null;
  program: { id: string; stamps_required: number };
};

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

  const [stamps, redemptions, newCustomers, { count: totalCustomers }, { data: passes }] = await Promise.all([
    countSinceStartOfToday("stamp"),
    countSinceStartOfToday("redemption"),
    countSinceStartOfToday("customer"),
    supabase.from("customer").select("id", { count: "exact", head: true }).throwOnError(),
    supabase
      .from("pass")
      .select("id, stamp_count, last_stamp_at, program!inner(id, stamps_required)")
      .eq("program.is_default", true)
      .returns<PassRow[]>()
      .throwOnError(),
  ]);

  const fullPasses = passes.filter(
    (row) =>
      new Pass({
        id: row.id,
        programId: row.program.id,
        stampCount: row.stamp_count,
        lastStampAt: row.last_stamp_at ? new Date(row.last_stamp_at) : null,
        stampsRequired: row.program.stamps_required,
      }).isFull,
  );

  return {
    stamps,
    redemptions,
    newCustomers,
    readyToRedeem: fullPasses.length,
    totalCustomers: totalCustomers ?? 0,
  };
}
