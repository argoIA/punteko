import { tableCellClass } from "@/components/table-cell-class";
import { CustomersTable } from "./customers-table";

const SKELETON_ROWS = 6;
const barClass = "block animate-pulse rounded-field bg-surface";

export function CustomersTableSkeleton() {
  return (
    <>
      <p aria-hidden="true" className="mt-1 h-5" />
      <div className="mt-6">
        <CustomersTable>
          {Array.from({ length: SKELETON_ROWS }, (_, row) => (
            <tr key={row} aria-hidden="true">
              <td className={tableCellClass}>
                <span className="flex h-10 flex-col justify-center gap-3">
                  <span className={`${barClass} h-3.5 w-22`} />
                  <span className={`${barClass} h-3.5 w-26`} />
                </span>
              </td>
              <td className={tableCellClass}>
                <span className={`${barClass} h-3 w-13`} />
              </td>
              <td className={tableCellClass}>
                <span className={`${barClass} ml-auto h-3.5 w-10`} />
              </td>
              <td className={tableCellClass}>
                <span className={`${barClass} ml-auto h-3.5 w-3`} />
              </td>
            </tr>
          ))}
        </CustomersTable>
      </div>
    </>
  );
}
