"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/dashboard", label: "Hoy" },
  { href: "/dashboard/customers", label: "Clientes" },
] as const;

export function PanelTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Secciones del panel" className="px-5">
      <ul className="flex gap-1">
        {tabs.map(({ href, label }) => {
          const isCurrent = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex h-9 items-center rounded-full px-4 text-sm font-medium ${
                  isCurrent ? "bg-neutral-900 text-white" : "text-neutral-500"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
