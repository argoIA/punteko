import type { TableColumn } from "@/components/table";

export const notificationColumns: TableColumn[] = [
  { label: "Fecha", className: "w-17 md:w-30" },
  { label: "Hora", className: "w-16 md:w-25" },
  { label: "Mensaje" },
  { label: "Clientes", className: "w-18 text-right md:w-30" },
];
