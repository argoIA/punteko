import { ClockIcon } from "@/components/clock-icon";
import { MetricCard } from "@/components/metric-card";
import { UsersIcon } from "@/components/users-icon";
import { getTodaySummary } from "@/lib/today/today-summary";
import { LastEvent } from "./last-event";
import { summaryGridClass, summaryLabels } from "./summary-labels";

export async function TodaySummaryCards() {
  const summary = await getTodaySummary();
  const clock = <ClockIcon className="size-3.5" />;

  return (
    <div className={summaryGridClass}>
      <MetricCard
        label={summaryLabels.stamps}
        value={summary.stamps.count}
        icon={clock}
        detail={<LastEvent at={summary.stamps.lastAt} />}
      />
      <MetricCard
        label={summaryLabels.redemptions}
        value={summary.redemptions.count}
        icon={clock}
        detail={<LastEvent at={summary.redemptions.lastAt} />}
      />
      <MetricCard
        label={summaryLabels.newCustomers}
        value={summary.newCustomers.count}
        icon={clock}
        detail={<LastEvent at={summary.newCustomers.lastAt} />}
      />
      <MetricCard
        label={summaryLabels.readyToRedeem}
        value={summary.readyToRedeem}
        icon={<UsersIcon className="size-3.5" />}
        detail={
          <span>
            De <span className="font-mono">{summary.totalCustomers}</span> clientes
          </span>
        }
      />
    </div>
  );
}
