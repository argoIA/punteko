import { getTodaySummary } from "@/lib/today/today-summary";
import { SummaryCard } from "./summary-card";
import { summaryGridClass, summaryLabels } from "./summary-labels";

export async function TodaySummaryCards() {
  const summary = await getTodaySummary();

  return (
    <div className={summaryGridClass}>
      <SummaryCard label={summaryLabels.stampsToday} value={summary.stampsToday} />
      <SummaryCard label={summaryLabels.redemptionsToday} value={summary.redemptionsToday} />
      <SummaryCard label={summaryLabels.newCustomersToday} value={summary.newCustomersToday} />
      <SummaryCard label={summaryLabels.readyToRedeem} value={summary.readyToRedeem} />
    </div>
  );
}
