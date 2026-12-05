import type { ReactNode } from "react";

type CustomersTableFrameProps = {
  children: ReactNode;
};

const headerClass = "px-3 py-3 md:px-4 text-xs font-medium text-neutral-500";

export function CustomersTableFrame({ children }: CustomersTableFrameProps) {
  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Clientes</caption>
        <thead className="border-b border-neutral-200 bg-neutral-50">
          <tr>
            <th scope="col" className={headerClass}>Cliente</th>
            <th scope="col" className={`${headerClass} hidden md:table-cell`}>Email</th>
            <th scope="col" className={headerClass}>Promociones</th>
            <th scope="col" className={`${headerClass} text-right`}>Sellos</th>
            <th scope="col" className={`${headerClass} text-right`}>Canjes</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">{children}</tbody>
      </table>
    </div>
  );
}
