import { tableCellClass } from "@/components/Table/table-cell-class";
import { HistorySection } from "../HistorySection";

const SKELETON_ROWS = 3;
const barClass = "my-0.75 block h-3.5 animate-pulse rounded-field bg-surface";

export function NotificationHistorySkeleton() {
  return (
    <HistorySection>
      {Array.from({ length: SKELETON_ROWS }, (_, row) => (
        <tr key={row} aria-hidden="true" className="md:h-11.5">
          <td className={tableCellClass}>
            <span className={`${barClass} w-10`} />
          </td>
          <td className={tableCellClass}>
            <span className={`${barClass} w-10`} />
          </td>
          <td className={tableCellClass}>
            <span className={`${barClass} w-4/5`} />
            <span className={`${barClass} mt-1.5 w-3/5 md:hidden`} />
          </td>
          <td className={tableCellClass}>
            <span className={`${barClass} ml-auto w-5`} />
          </td>
        </tr>
      ))}
    </HistorySection>
  );
}
