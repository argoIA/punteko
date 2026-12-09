import type { TableColumn } from "@/components/table";

export const customerColumns: TableColumn[] = [
  { label: "Cliente" },
  { label: "Promociones", className: "w-21 md:w-40" },
  { label: "Tarjeta", className: "w-21 text-right md:w-30" },
  { label: "Premios", className: "w-16 text-right md:w-30" },
];
