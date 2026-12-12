import { tableCellClass } from "@/components/table-cell-class";
import type { CustomerSummary } from "@/lib/customers/list-customers";
import { CardProgress } from "./card-progress";
import { PromotionsStatus } from "./promotions-status";

type CustomerRowProps = {
  customer: CustomerSummary;
};

export function CustomerRow({ customer }: CustomerRowProps) {
  return (
    <tr>
      <td className={tableCellClass}>
        <p className="truncate font-medium text-text">{customer.name}</p>
        <p className="truncate text-text-muted">{customer.email}</p>
      </td>
      <td className={tableCellClass}>
        <PromotionsStatus accepted={customer.acceptsPromotions} />
      </td>
      <td className={tableCellClass}>
        <CardProgress
          stampCount={customer.stampCount}
          stampsRequired={customer.stampsRequired}
          isFull={customer.hasFullCard}
        />
      </td>
      <td className={`${tableCellClass} text-right font-mono font-semibold text-text`}>{customer.redemptionCount}</td>
    </tr>
  );
}
