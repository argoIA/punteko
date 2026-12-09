import { Suspense } from "react";
import { Header } from "@/components/header";
import { OwnerProfile } from "./owner-profile";
import { PanelTabs } from "./panel-tabs";
import { ScanFab } from "./scan-fab";
import { ScanLink } from "./scan-link";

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
      <div className="mx-auto w-full max-w-280 py-6 pb-24 md:pb-0">
        <PanelTabs />
        {children}
      </div>
      <ScanFab />
    </>
  );
}
