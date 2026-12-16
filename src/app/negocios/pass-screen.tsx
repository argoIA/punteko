import Image from "next/image";
import { PassPreview } from "@/app/unete/[slug]/pase/[passId]/pass-preview";
import appleWalletBadge from "@/app/unete/[slug]/pase/[passId]/add-to-apple-wallet.svg";
import googleWalletBadge from "@/app/unete/[slug]/pase/[passId]/add-to-google-wallet.svg";
import { CASA_LISA } from "./casa-lisa";

type PassScreenProps = {
  withGreeting: boolean;
};

export function PassScreen({ withGreeting }: PassScreenProps) {
  return (
    <div className={`flex h-[844px] flex-col gap-8 px-5 ${withGreeting ? "pt-14" : "pt-28"}`}>
      {withGreeting && (
        <>
          <Image src={CASA_LISA.logoUrl} alt="" width={144} height={144} className="self-center" />
          <div className="flex flex-col items-center gap-2 pt-2 text-center">
            <p className="font-display text-metric font-semibold text-text">Hola, Andrés</p>
            <p className="text-base text-text-muted">Tu tarjeta de {CASA_LISA.name} está lista.</p>
          </div>
        </>
      )}
      <PassPreview color={CASA_LISA.color} reward={CASA_LISA.reward} stampsRequired={CASA_LISA.stampsRequired} />
      <div className={`flex flex-col items-center gap-3 ${withGreeting ? "mt-auto pb-10" : ""}`}>
        <Image src={appleWalletBadge} alt="" className="h-13 w-auto" />
        <Image src={googleWalletBadge} alt="" className="h-13 w-auto" />
      </div>
    </div>
  );
}
