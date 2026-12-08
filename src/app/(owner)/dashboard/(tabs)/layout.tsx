import Link from "next/link";
import { Header } from "@/components/header";
import { LogoutButton } from "./logout-button";
import { PanelTabs } from "./panel-tabs";

export default function TabsLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <>
      <Header>
        <div className="flex items-center gap-5">
          <LogoutButton />
          <Link
            href="/dashboard/scan"
            className="flex h-11 items-center rounded-md bg-neutral-900 px-5 text-sm font-semibold text-white"
          >
            Escanear
          </Link>
        </div>
      </Header>
      <PanelTabs />
      {children}
    </>
  );
}
