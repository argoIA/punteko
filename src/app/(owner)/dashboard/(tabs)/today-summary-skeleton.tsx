import { SummaryCard } from "./summary-card";
import { summaryGridClass, summaryLabels } from "./summary-labels";

export function TodaySummarySkeleton() {
  return (
    <div className={summaryGridClass} aria-hidden="true">
      {Object.values(summaryLabels).map((label) => (
        <SummaryCard key={label} label={label} value={0} isPlaceholder />
      ))}
    </div>
  );
}
