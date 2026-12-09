import Link from "next/link";
import type { ReactNode } from "react";

type TabProps = {
  href: string;
  isCurrent: boolean;
  hasOwnBackground?: boolean;
  children: ReactNode;
};

export function Tab({ href, isCurrent, hasOwnBackground = true, children }: TabProps) {
  const currentClass = hasOwnBackground ? "bg-bg text-text shadow-[0_1px_2px_rgb(0_0_0/10%)]" : "text-text";

  return (
    <li className="relative">
      <Link
        href={href}
        aria-current={isCurrent ? "page" : undefined}
        className={`flex h-9 items-center rounded-field px-4 text-sm font-medium transition-colors motion-reduce:transition-none ${
          isCurrent ? currentClass : "text-text-muted hover:text-text active:bg-surface-active"
        }`}
      >
        {children}
      </Link>
    </li>
  );
}
