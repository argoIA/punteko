import type { ReactNode } from "react";
import { PanelTabs } from "./panel-tabs";

type PanelGridProps = {
  children: ReactNode;
};

export function PanelGrid({ children }: PanelGridProps) {
  return (
    <div className="grid w-full py-6 pb-24 md:pb-0 lg:grid-cols-[minmax(11.25rem,1fr)_minmax(0,70rem)_minmax(11.25rem,1fr)] lg:[grid-template-areas:'left_main_right']">
      <div className="hidden pt-8 pl-5 lg:block lg:[grid-area:left]">
        <PanelTabs orientation="vertical" />
      </div>
      <div className="min-w-0 lg:[grid-area:main]">{children}</div>
    </div>
  );
}
