import { Suspense } from "react";
import { Header } from "@/components/Header";
import { OwnerProfile } from "./ui/profile/OwnerProfile";
import { PanelGrid } from "./ui/navigation/PanelGrid";
import { PanelTabs } from "./ui/navigation/PanelTabs";
import { ScanFab } from "./ui/navigation/ScanFab";
import { ScanLink } from "./ui/navigation/ScanLink";

export default function TabsLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <>
      <Header>
        <div className="flex items-center gap-3">
          <ScanLink />
          <Suspense fallback={<span aria-hidden="true" className="m-0.5 size-10 rounded-full bg-surface" />}>
            <OwnerProfile />
          </Suspense>
        </div>
      </Header>
      <PanelGrid>
        <div className="px-5 lg:hidden">
          <PanelTabs />
        </div>
        {children}
      </PanelGrid>
      <ScanFab />
    </>
  );
}
