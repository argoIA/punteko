import type { ReactNode } from "react";

type ListRowProps = {
  time: ReactNode;
  icon?: ReactNode;
  children: ReactNode;
  trailing?: ReactNode;
};

export function ListRow({ time, icon, children, trailing }: ListRowProps) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 text-sm">
      <span className="w-11 shrink-0 text-neutral-500 tabular-nums">{time}</span>
      {icon && <span className="flex size-5 shrink-0 items-center justify-center">{icon}</span>}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {trailing && <span className="shrink-0 text-neutral-500 tabular-nums">{trailing}</span>}
    </li>
  );
}
