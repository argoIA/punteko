import type { ReactNode } from "react";

export type TableColumn = {
  label: string;
  className?: string;
};

type TableProps = {
  caption: string;
  columns: TableColumn[];
  children: ReactNode;
};

export function Table({ caption, columns, children }: TableProps) {
  return (
    <div className="overflow-hidden rounded-control border border-surface bg-bg">
      <table className="w-full table-fixed text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface">
          <tr>
            {columns.map((column) => (
              <th
                key={column.label}
                scope="col"
                className={`h-10 px-2 text-xs font-medium whitespace-nowrap text-text-subtle first:pl-3 last:pr-3 md:px-3 md:first:pl-4 md:last:pr-4 ${column.className ?? ""}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface">{children}</tbody>
      </table>
    </div>
  );
}
