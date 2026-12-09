import type { ReactNode } from "react";

type TabBarProps = {
  label: string;
  children: ReactNode;
};

export function TabBar({ label, children }: TabBarProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex w-fit gap-1 rounded-control bg-surface p-1">{children}</ul>
    </nav>
  );
}
