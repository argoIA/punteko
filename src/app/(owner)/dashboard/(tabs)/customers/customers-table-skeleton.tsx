import { CustomersTableFrame } from "./customers-table-frame";

const SKELETON_ROWS = 6;
const placeholderClass = "rounded bg-neutral-100 text-transparent";

export function CustomersTableSkeleton() {
  return (
    <CustomersTableFrame>
      {Array.from({ length: SKELETON_ROWS }, (_, row) => (
        <tr key={row} aria-hidden="true" className="animate-pulse">
          <td className="w-full max-w-0 px-3 py-3 md:w-auto md:max-w-48 md:px-4">
            <p className="truncate font-medium">
              <span className={placeholderClass}>Nombre Apellido</span>
            </p>
            <p className="truncate md:hidden">
              <span className={placeholderClass}>nombre@correo.es</span>
            </p>
          </td>
          <td className="hidden px-3 py-3 md:px-4 md:table-cell">
            <span className={placeholderClass}>nombre.apellido@correo.es</span>
          </td>
          <td className="px-3 py-3 md:px-4">
            <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${placeholderClass}`}>No</span>
          </td>
          <td className="px-3 py-3 md:px-4 text-right whitespace-nowrap tabular-nums">
            <span className={placeholderClass}>0 / 0</span>
          </td>
          <td className="px-3 py-3 md:px-4 text-right tabular-nums">
            <span className={placeholderClass}>0</span>
          </td>
        </tr>
      ))}
    </CustomersTableFrame>
  );
}
