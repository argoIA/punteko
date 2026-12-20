import type { Metadata } from "next";
import { Suspense } from "react";
import { listCustomers } from "@/lib/customers/list-customers";
import { CustomerRow } from "./ui/CustomerRow";
import { CustomersEmptyRow } from "./ui/CustomersEmptyRow";
import { CustomersTable } from "./ui/CustomersTable";
import { CustomersTableSkeleton } from "./ui/CustomersTableSkeleton";

export const metadata: Metadata = {
  title: "Clientes | Punteko",
};

export default function CustomersPage() {
  return (
    <main className="w-full px-5 py-8">
      <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-text">Clientes</h1>
      <Suspense fallback={<CustomersTableSkeleton />}>
        <CustomersList />
      </Suspense>
    </main>
  );
}

async function CustomersList() {
  const customers = await listCustomers();

  return (
    <>
      <p className="mt-1 h-5 text-sm text-text-muted">
        <span className="font-mono">{customers.length}</span> {customers.length === 1 ? "cliente" : "clientes"}
      </p>
      <div className="mt-6">
        <CustomersTable>
          {customers.length === 0 ? (
            <CustomersEmptyRow />
          ) : (
            customers.map((customer) => <CustomerRow key={customer.id} customer={customer} />)
          )}
        </CustomersTable>
      </div>
    </>
  );
}
