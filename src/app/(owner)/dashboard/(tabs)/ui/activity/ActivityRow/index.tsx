import { tableCellClass } from "@/components/Table/table-cell-class";
import type { ActivityEntry } from "@/lib/today/today-activity";
import { ActivityDetail } from "../ActivityDetail";
import { ActivityKind } from "../ActivityKind";
import { ClockTime } from "../ClockTime";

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
      <td className={tableCellClass}>
        <p className="truncate font-medium text-text">{entry.customerName}</p>
        <p className="truncate text-text-muted">
          <ActivityDetail entry={entry} />
        </p>
      </td>
    </tr>
  );
}
