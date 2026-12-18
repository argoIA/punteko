import { datedMessage } from "@/domain/news";
import { BusinessLogo } from "./business-logo";
import type { PhonePreviewProps } from "./notification-preview";
import { PreviewMessage } from "./preview-message";

export function IphonePreview({ news, businessName, logoUrl }: PhonePreviewProps) {
  return (
    <div className="flex gap-2.5 rounded-[18px] bg-bg p-3 text-[15px] leading-5 shadow-[0_1px_2px_rgb(0_0_0/10%)]">
      <BusinessLogo url={logoUrl} className="rounded-[9px]" />
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-2">
          <p className="truncate font-semibold text-text">{businessName}</p>
          <p className="text-[13px] text-text-muted">ahora</p>
        </div>
        <PreviewMessage>{news.message && datedMessage(news)}</PreviewMessage>
      </div>
    </div>
  );
}
