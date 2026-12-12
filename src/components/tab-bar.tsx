import type { ReactNode } from "react";

type TabBarProps = {
  label: string;
  orientation?: "horizontal" | "vertical";
  currentIndex?: number;
  children: ReactNode;
};

const verticalTabStep = "2.5rem";

export function TabBar({ label, orientation = "horizontal", currentIndex = 0, children }: TabBarProps) {
  if (orientation === "horizontal") {
    return (
      <nav aria-label={label}>
        <ul className="flex w-fit gap-1 rounded-control bg-surface p-1">{children}</ul>
      </nav>
    );
  }

  return (
    <nav aria-label={label}>
      <ul className="relative flex w-40 flex-col gap-1 rounded-control bg-surface p-1">
        <li
          aria-hidden="true"
          className="absolute inset-x-1 top-1 h-9 rounded-field bg-bg shadow-[0_1px_2px_rgb(0_0_0/10%)] transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ transform: `translateY(calc(${currentIndex} * ${verticalTabStep}))` }}
        />
        {children}
      </ul>
    </nav>
  );
}
