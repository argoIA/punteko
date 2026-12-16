import Image from "next/image";
import appleWalletBadge from "@/app/unete/[slug]/pase/[passId]/add-to-apple-wallet.svg";
import googleWalletBadge from "@/app/unete/[slug]/pase/[passId]/add-to-google-wallet.svg";
import { Logo } from "@/components/logo";
import { CASA_LISA } from "./casa-lisa";
import { CasaLisaStamp } from "./casa-lisa-stamp";
import { QrCode } from "./qr-code";

const DISPLAY_WIDTH = 420;

type CounterDisplayProps = {
  width: number;
};

export function CounterDisplay({ width }: CounterDisplayProps) {
  return (
    <div
      role="img"
      aria-label="Expositor de Casa Lisa en el mostrador, con el QR para unirse"
      className="overflow-hidden rounded-md shadow-[0_2px_4px_rgb(0_0_0/10%),0_12px_28px_rgb(0_0_0/16%)]"
    >
      <div
        aria-hidden="true"
        className="flex h-[592px] w-[420px] flex-col items-center justify-between bg-bg px-10 pt-10 pb-9"
        style={{ zoom: width / DISPLAY_WIDTH }}
      >
        <Image src={CASA_LISA.logoUrl} alt="" width={72} height={72} />
        <div className="flex w-full flex-col items-center gap-3.5">
          <p className="text-center font-display text-[26px] leading-[30px] font-semibold tracking-display text-text">
            Tu tarjeta de sellos,
            <br />
            en el teléfono
          </p>
          <div className="flex gap-1.5">
            {Array.from({ length: CASA_LISA.stampsRequired }, (_, index) => (
              <CasaLisaStamp key={index} stamped={index < CASA_LISA.stamped} className="size-[30px]" />
            ))}
          </div>
          <p className="text-[15px] leading-[22px] text-text-muted">
            {CASA_LISA.stampsRequired} sellos = <strong className="font-semibold text-text">un tiramisú della casa</strong>
          </p>
        </div>
        <div className="flex flex-col items-center gap-2.5">
          <QrCode value={CASA_LISA.joinUrl} color={CASA_LISA.color} className="size-32" />
          <p className="text-sm font-medium text-text">Escanea con la cámara</p>
        </div>
        <div className="flex flex-col items-center gap-3.5">
          <div className="flex items-center gap-2">
            <Image src={appleWalletBadge} alt="" className="h-7 w-auto" />
            <Image src={googleWalletBadge} alt="" className="h-7 w-auto" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            con
            <Logo />
          </div>
        </div>
      </div>
    </div>
  );
}
