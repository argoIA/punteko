"use client";

import { useEffect, useState } from "react";
import { PendingNotice } from "@/components/pending-notice";
import appleWalletBadge from "./add-to-apple-wallet.svg";
import googleWalletBadge from "./add-to-google-wallet.svg";
import { WalletLink } from "./wallet-link";

const RETRY_AFTER_MS = 15_000;

type WalletButtonsProps = {
  passId: string;
};

export function WalletButtons({ passId }: WalletButtonsProps) {
  const [isPreparing, setIsPreparing] = useState(false);

  useEffect(() => {
    if (!isPreparing) {
      return;
    }

    const showButtons = () => setIsPreparing(false);
    const timeout = setTimeout(showButtons, RETRY_AFTER_MS);
    window.addEventListener("pageshow", showButtons);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("pageshow", showButtons);
    };
  }, [isPreparing]);

  return (
    <div className="mt-12 grid">
      <div
        className={`col-start-1 row-start-1 flex flex-wrap justify-center gap-x-2 gap-y-3 ${isPreparing ? "invisible" : ""}`}
      >
        <WalletLink
          href={`/api/wallet/apple/${passId}`}
          badge={appleWalletBadge}
          label="Añadir a Cartera de Apple"
          onClick={() => setIsPreparing(true)}
        />
        <WalletLink
          href={`/api/wallet/google/${passId}`}
          badge={googleWalletBadge}
          label="Añadir a Google Wallet"
          onClick={() => setIsPreparing(true)}
        />
      </div>
      {isPreparing && (
        <div className="col-start-1 row-start-1 flex items-center justify-center">
          <PendingNotice label="Preparando tu tarjeta…" />
        </div>
      )}
    </div>
  );
}
