"use client";

import { usePathname } from "next/navigation";
import { Tab } from "@/components/tab";
import { TabBar } from "@/components/tab-bar";

const tabs = [
  { href: "/dashboard", label: "Resumen" },
  { href: "/dashboard/customers", label: "Clientes" },
] as const;

type PanelTabsProps = {
  orientation?: "horizontal" | "vertical";
};

export function PanelTabs({ orientation = "horizontal" }: PanelTabsProps) {
  const pathname = usePathname();
  const currentIndex = tabs.findIndex(({ href }) => href === pathname);

  return (
    <TabBar label="Secciones del panel" orientation={orientation} currentIndex={currentIndex}>
      {tabs.map(({ href, label }) => (
        <Tab key={href} href={href} isCurrent={pathname === href} hasOwnBackground={orientation === "horizontal"}>
          {label}
        </Tab>
      ))}
    </TabBar>
  );
}
