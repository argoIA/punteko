import type { ReactNode } from "react";
import { Table } from "@/components/Table";
import { notificationColumns } from "../../lib/notification-columns";

type HistorySectionProps = {
  children: ReactNode;
};

export function HistorySection({ children }: HistorySectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-text">Enviadas</h2>
      <Table caption="Notificaciones enviadas" columns={notificationColumns}>
        {children}
      </Table>
    </section>
  );
}
