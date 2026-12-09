"use client";

import { usePathname } from "next/navigation";
import { Tab } from "@/components/tab";
import { TabBar } from "@/components/tab-bar";

const tabs = [
  { href: "/dashboard", label: "Resumen" },
  { href: "/dashboard/customers", label: "Clientes" },
] as const;

export function PanelTabs() {
  const pathname = usePathname();

  return (
    <div className="px-5">
      <TabBar label="Secciones del panel">
        {tabs.map(({ href, label }) => (
          <Tab key={href} href={href} isCurrent={pathname === href}>
            {label}
          </Tab>
        ))}
      </TabBar>
    </div>
  );
}
