import { GiftIcon } from "@/components/icons/GiftIcon";

type CardProgressProps = {
  stampCount: number;
  stampsRequired: number;
  isFull: boolean;
};

export function CardProgress({ stampCount, stampsRequired, isFull }: CardProgressProps) {
  return (
    <span className="flex items-center justify-end gap-1.5 font-mono whitespace-nowrap">
      {isFull && (
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
          <GiftIcon className="size-3 stroke-2" />
          <span className="sr-only">Premio listo</span>
        </span>
      )}
      <span>
        <span className="font-semibold text-text">{stampCount}</span>
        <span className="text-text-subtle">/{stampsRequired}</span>
      </span>
    </span>
  );
}
