import { Table } from "@/components/Table";
import { tableCellClass } from "@/components/Table/table-cell-class";
import { activityColumns } from "../../../lib/activity-columns";

const SKELETON_ROWS = 4;
const barClass = "block animate-pulse rounded-field bg-surface";

export function ActivityTableSkeleton() {
  return (
    <Table caption="Actividad" columns={activityColumns}>
      {Array.from({ length: SKELETON_ROWS }, (_, row) => (
        <tr key={row} aria-hidden="true">
          <td className={tableCellClass}>
            <span className={`${barClass} h-3.5 w-10`} />
          </td>
          <td className={tableCellClass}>
            <span className={`${barClass} h-6 w-16`} />
          </td>
          <td className={tableCellClass}>
            <span className="flex h-10 flex-col justify-center gap-3">
              <span className={`${barClass} h-3.5 w-24`} />
              <span className={`${barClass} h-3.5 w-32`} />
            </span>
          </td>
        </tr>
      ))}
    </Table>
  );
}
