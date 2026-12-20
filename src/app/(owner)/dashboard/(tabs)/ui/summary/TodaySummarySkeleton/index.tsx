import { MetricCardSkeleton } from "@/components/MetricCardSkeleton";
import { summaryGridClass, summaryLabels } from "../../../lib/summary-labels";

export function TodaySummarySkeleton() {
  return (
    <div className={summaryGridClass} aria-hidden="true">
      {Object.values(summaryLabels).map((label) => (
        <MetricCardSkeleton key={label} label={label} />
      ))}
    </div>
  );
}
