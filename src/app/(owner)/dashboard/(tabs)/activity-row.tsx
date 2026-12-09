import { tableCellClass } from "@/components/table-cell-class";
import type { ActivityEntry } from "@/lib/today/today-activity";
import { ActivityDetail } from "./activity-detail";
import { ActivityKind } from "./activity-kind";
import { ClockTime } from "./clock-time";

type ActivityRowProps = {
  entry: ActivityEntry;
};

export function ActivityRow({ entry }: ActivityRowProps) {
  return (
    <tr>
      <td className={`${tableCellClass} text-text-muted`}>
        <ClockTime at={entry.at} />
      </td>
      <td className={tableCellClass}>
        <ActivityKind kind={entry.kind} />
      </td>
      <td className={`${tableCellClass} w-full max-w-0`}>
        <p className="truncate font-medium text-text">{entry.customerName}</p>
        <p className="truncate text-text-muted">
          <ActivityDetail entry={entry} />
        </p>
      </td>
    </tr>
  );
}
