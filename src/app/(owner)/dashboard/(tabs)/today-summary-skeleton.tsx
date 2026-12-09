import { MetricCardSkeleton } from "@/components/metric-card-skeleton";
import { summaryGridClass, summaryLabels } from "./summary-labels";

export function TodaySummarySkeleton() {
  return (
    <div className={summaryGridClass} aria-hidden="true">
      {Object.values(summaryLabels).map((label) => (
        <MetricCardSkeleton key={label} label={label} />
      ))}
    </div>
  );
}
