import Link from "next/link";
import type { ReactNode } from "react";

type TabProps = {
  href: string;
  isCurrent: boolean;
  children: ReactNode;
};

export function Tab({ href, isCurrent, children }: TabProps) {
  return (
    <li>
      <Link
        href={href}
        aria-current={isCurrent ? "page" : undefined}
        className={`flex h-9 items-center rounded-field px-4 text-sm font-medium ${
          isCurrent
            ? "bg-bg text-text shadow-[0_1px_2px_rgb(0_0_0/10%)]"
            : "text-text-muted hover:text-text active:bg-surface-active"
        }`}
      >
        {children}
      </Link>
    </li>
  );
}
