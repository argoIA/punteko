import { ClockIcon } from "@/components/icons/ClockIcon";
import { MetricCard } from "@/components/MetricCard";
import { UsersIcon } from "@/components/icons/UsersIcon";
import { getTodaySummary } from "@/lib/today/today-summary";
import { LastEvent } from "../../activity/LastEvent";
import { summaryGridClass, summaryLabels } from "../../../lib/summary-labels";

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
