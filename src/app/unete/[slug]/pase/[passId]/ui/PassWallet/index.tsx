"use client";

import { Button } from "@/components/Button";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { Notice } from "@/components/Notice";
import { StampLoader } from "@/components/stamp/StampLoader";
import { PassGreeting } from "../PassGreeting";
import { PassPreview } from "../PassPreview";
import { useWalletPassStatus } from "../../lib/use-wallet-pass-status";
import { WalletButtons } from "../WalletButtons";

type PassWalletProps = {
  passId: string;
  firstName: string;
  businessName: string;
  color: string;
  reward: string;
  stampsRequired: number;
};

export function PassWallet({ passId, firstName, businessName, color, reward, stampsRequired }: PassWalletProps) {
  const { status, startLoading, retry } = useWalletPassStatus();

  return (
    <div className="flex grow flex-col gap-8">
      {status === "ready" ? (
        <Notice variant="success" align="center" icon={<CheckIcon />} title={`¡Listo, ${firstName}!`}>
          Tu tarjeta ya está en tu Wallet. Enséñala en caja cada vez que vengas.
        </Notice>
      ) : (
        <PassGreeting firstName={firstName} businessName={businessName} />
      )}
      <PassPreview color={color} reward={reward} stampsRequired={stampsRequired} />
      <div className="mt-auto flex flex-col items-center gap-3">
        {status === "failed" && (
          <p role="alert" className="text-center text-sm text-balance text-danger-text">
            No hemos podido preparar tu tarjeta. Vuelve a intentarlo.
          </p>
        )}
        {status === "loading" && (
          <div role="status" className="flex h-29 flex-col items-center justify-center gap-4" style={{ color }}>
            <StampLoader tone="current" className="size-8" />
            <p className="text-base text-text-muted">Preparando tu tarjeta…</p>
          </div>
        )}
        {(status === "idle" || status === "failed") && <WalletButtons passId={passId} onAdd={startLoading} />}
        {status === "ready" && (
          <div className="flex items-center flex-col gap-1.5">
            <p className="text-sm text-text-muted">
              ¿No te aparece?
            </p>
            <Button variant="ghost" underline onClick={retry}>
              Vuelve a añadirla
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
