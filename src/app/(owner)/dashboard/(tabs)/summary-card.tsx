type SummaryCardProps = {
  label: string;
  value: number;
  isPlaceholder?: boolean;
};

export function SummaryCard({ label, value, isPlaceholder = false }: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
        <span className={isPlaceholder ? "animate-pulse rounded bg-neutral-100 text-transparent" : undefined}>
          {value}
        </span>
      </p>
    </div>
  );
}
