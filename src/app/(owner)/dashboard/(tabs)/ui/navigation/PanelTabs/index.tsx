"use client";

import { usePathname } from "next/navigation";
import { Tab } from "@/components/tabs/Tab";
import { TabBar } from "@/components/tabs/TabBar";

const tabs = [
  { href: "/dashboard", label: "Resumen" },
  { href: "/dashboard/customers", label: "Clientes" },
  { href: "/dashboard/notifications", label: "Notificaciones" },
] as const;

function isCurrentTab(href: string, pathname: string): boolean {
  return pathname === href || pathname === `${href}/new`;
}

type PanelTabsProps = {
  orientation?: "horizontal" | "vertical";
};

export function PanelTabs({ orientation = "horizontal" }: PanelTabsProps) {
  const pathname = usePathname();
  const currentIndex = tabs.findIndex(({ href }) => isCurrentTab(href, pathname));

  return (
    <TabBar label="Secciones del panel" orientation={orientation} currentIndex={currentIndex}>
      {tabs.map(({ href, label }) => (
        <Tab key={href} href={href} isCurrent={isCurrentTab(href, pathname)} hasOwnBackground={orientation === "horizontal"}>
          {label}
        </Tab>
      ))}
    </TabBar>
  );
}
