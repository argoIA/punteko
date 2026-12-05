import { Pass } from "@/domain/pass";
import { startOfTodayInMadrid } from "@/domain/today";
import { createOwnerClient } from "@/lib/supabase/server";

type PassRow = {
  id: string;
  stamp_count: number;
  last_stamp_at: string | null;
  program: { id: string; stamps_required: number };
};

export type TodaySummary = {
  stampsToday: number;
  redemptionsToday: number;
  newCustomersToday: number;
  readyToRedeem: number;
};

export async function getTodaySummary(): Promise<TodaySummary> {
  const supabase = await createOwnerClient();
  const startOfToday = startOfTodayInMadrid(new Date()).toISOString();
  const countSinceStartOfToday = async (table: "stamp" | "redemption" | "customer") => {
    const { count } = await supabase
      .from(table)
      .select("id", { count: "exact", head: true })
      .gte("created_at", startOfToday)
      .throwOnError();
    return count ?? 0;
  };

  const [stampsToday, redemptionsToday, newCustomersToday, { data: passes }] = await Promise.all([
    countSinceStartOfToday("stamp"),
    countSinceStartOfToday("redemption"),
    countSinceStartOfToday("customer"),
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

  return { stampsToday, redemptionsToday, newCustomersToday, readyToRedeem: fullPasses.length };
}
