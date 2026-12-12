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
      <div className="grid w-full py-6 pb-24 md:pb-0 lg:grid-cols-[minmax(11.25rem,1fr)_minmax(0,70rem)_minmax(11.25rem,1fr)] lg:[grid-template-areas:'left_main_right']">
        <div className="hidden pt-8 pl-5 lg:block lg:[grid-area:left]">
          <PanelTabs orientation="vertical" />
        </div>
        <div className="min-w-0 lg:[grid-area:main]">
          <div className="px-5 lg:hidden">
            <PanelTabs />
          </div>
          {children}
        </div>
      </div>
      <ScanFab />
    </>
  );
}
