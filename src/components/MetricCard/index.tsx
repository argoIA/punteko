import type { ReactNode } from "react";

type MetricCardProps = {
  label: string;
  value: number;
  icon: ReactNode;
  detail: ReactNode;
};

export function MetricCard({ label, value, icon, detail }: MetricCardProps) {
  return (
    <div className="rounded-control bg-surface p-1">
      <div className="flex flex-col gap-2 rounded-field bg-bg p-3">
        <p className="text-xs font-medium text-text-subtle">{label}</p>
        <p className="font-mono text-metric font-semibold text-text">{value}</p>
        <p className="flex items-center gap-1.5 text-sm whitespace-nowrap text-text-muted">
          <span className="size-3.5 shrink-0">{icon}</span>
          {detail}
        </p>
      </div>
    </div>
  );
}
