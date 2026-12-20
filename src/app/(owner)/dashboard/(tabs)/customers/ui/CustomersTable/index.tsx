import type { ReactNode } from "react";
import { Table } from "@/components/Table";
import { customerColumns } from "../../lib/customer-columns";

type CustomersTableProps = {
  children: ReactNode;
};

export function CustomersTable({ children }: CustomersTableProps) {
  return (
    <Table caption="Clientes" columns={customerColumns}>
      {children}
    </Table>
  );
}
