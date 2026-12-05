import type { CustomerSummary } from "@/lib/customers/list-customers";
import { CustomersTableFrame } from "./customers-table-frame";
import { PromotionsBadge } from "./promotions-badge";

type CustomersTableProps = {
  customers: CustomerSummary[];
};

export function CustomersTable({ customers }: CustomersTableProps) {
  return (
    <CustomersTableFrame>
      {customers.map((customer) => (
        <tr key={customer.id}>
          <td className="w-full max-w-0 px-3 py-3 md:w-auto md:max-w-48 md:px-4">
            <p className="truncate font-medium text-neutral-900">{customer.name}</p>
            <p className="truncate text-neutral-500 md:hidden">{customer.email}</p>
          </td>
          <td className="hidden px-3 py-3 md:px-4 text-neutral-600 md:table-cell">{customer.email}</td>
          <td className="px-3 py-3 md:px-4">
            <PromotionsBadge accepted={customer.acceptsPromotions} />
          </td>
          <td className="px-3 py-3 md:px-4 text-right whitespace-nowrap tabular-nums">
            <span className="font-semibold text-neutral-900">{customer.stampCount}</span>
            <span className="text-neutral-400"> / {customer.stampsRequired}</span>
          </td>
          <td className="px-3 py-3 md:px-4 text-right font-semibold text-neutral-900 tabular-nums">
            {customer.redemptionCount}
          </td>
        </tr>
      ))}
    </CustomersTableFrame>
  );
}
