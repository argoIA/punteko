import { ListRow } from "./list-row";

const SKELETON_ROWS = 3;
const placeholderClass = "rounded bg-neutral-100 text-transparent";

type ListSkeletonProps = {
  withIcon?: boolean;
};

export function ListSkeleton({ withIcon = false }: ListSkeletonProps) {
  return (
    <ul className="animate-pulse divide-y divide-neutral-100" aria-hidden="true">
      {Array.from({ length: SKELETON_ROWS }, (_, row) => (
        <ListRow
          key={row}
          time={<span className={placeholderClass}>00:00</span>}
          icon={withIcon && <span className={`size-5 ${placeholderClass}`} />}
        >
          <span className={placeholderClass}>Nombre Apellido · +1 sello</span>
        </ListRow>
      ))}
    </ul>
  );
}
