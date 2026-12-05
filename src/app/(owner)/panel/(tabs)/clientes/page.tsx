import type { Metadata } from "next";
import { Suspense } from "react";
import { listCustomers } from "@/lib/customers/list-customers";
import { createOwnerClient } from "@/lib/supabase/server";
import { CustomersTable } from "./customers-table";
import { CustomersTableSkeleton } from "./customers-table-skeleton";

export const metadata: Metadata = {
  title: "Clientes · Punteko",
};

export default function CustomersPage() {
  return (
    <main className="w-full px-5 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Clientes</h1>
      <Suspense fallback={<CustomersTableSkeleton />}>
        <CustomersList />
      </Suspense>
    </main>
  );
}

async function CustomersList() {
  const customers = await listCustomers();

  if (customers.length === 0) {
    return <EmptyCustomers />;
  }

  return <CustomersTable customers={customers} />;
}

async function EmptyCustomers() {
  const supabase = await createOwnerClient();
  const { data: business } = await supabase
    .from("business")
    .select("slug")
    .limit(1)
    .single<{ slug: string }>()
    .throwOnError();

  return (
    <p className="mt-6 text-sm text-neutral-600">
      Aún no tienes clientes. Comparte el QR de{" "}
      <span className="font-medium text-neutral-900">/unete/{business.slug}</span>
    </p>
  );
}
