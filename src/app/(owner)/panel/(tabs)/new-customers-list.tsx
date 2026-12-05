import { listNewCustomersToday } from "@/lib/today/new-customers-today";
import { ClockTime } from "./clock-time";
import { ListRow } from "./list-row";

export async function NewCustomersList() {
  const customers = await listNewCustomersToday();

  if (customers.length === 0) {
    return <p className="px-4 py-6 text-sm text-neutral-500">Hoy aún no hay clientes nuevos</p>;
  }

  return (
    <ul className="divide-y divide-neutral-100">
      {customers.map((customer) => (
        <ListRow key={customer.id} time={<ClockTime at={customer.joinedAt} />}>
          <span className="font-medium">{customer.name}</span>
        </ListRow>
      ))}
    </ul>
  );
}
