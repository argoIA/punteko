import { BusinessLogo } from "../BusinessLogo";
import type { PhonePreviewProps } from "../NotificationPreview";
import { PreviewMessage } from "../PreviewMessage";

const captionClass = "px-1 text-[13px] leading-4.5 text-text-muted";
const cardClass = "bg-bg text-[15px] leading-5 shadow-[0_1px_2px_rgb(0_0_0/10%)]";

export function AndroidPreview({ news, businessName, logoUrl }: PhonePreviewProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className={captionClass}>Aviso</p>
      <div className={`flex gap-2.5 rounded-3xl p-3 ${cardClass}`}>
        <BusinessLogo url={logoUrl} className="rounded-full" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-text-muted">Google Wallet · ahora</p>
          <p className="truncate font-semibold text-text">{businessName}</p>
          <p className="text-text-placeholder">El texto lo decide Google</p>
        </div>
      </div>
      <p className={captionClass}>Al abrir la tarjeta</p>
      <div className={`rounded-xl px-3.5 py-3 ${cardClass}`}>
        <p className="truncate font-semibold text-text">{businessName}</p>
        <PreviewMessage>{news.message}</PreviewMessage>
      </div>
    </div>
  );
}
