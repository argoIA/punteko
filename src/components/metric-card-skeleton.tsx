type MetricCardSkeletonProps = {
  label: string;
};

export function MetricCardSkeleton({ label }: MetricCardSkeletonProps) {
  return (
    <div className="rounded-control bg-surface p-1">
      <div className="flex flex-col gap-2 rounded-field bg-bg p-3">
        <p className="text-xs font-medium text-text-subtle">{label}</p>
        <div className="flex h-11 items-center">
          <span className="h-8 w-14 animate-pulse rounded-field bg-surface" />
        </div>
        <div className="flex h-5 items-center">
          <span className="h-3 w-28 animate-pulse rounded-field bg-surface" />
        </div>
      </div>
    </div>
  );
}
