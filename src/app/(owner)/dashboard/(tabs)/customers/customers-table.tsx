import type { ReactNode } from "react";
import { Table } from "@/components/table";
import { customerColumns } from "./customer-columns";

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
