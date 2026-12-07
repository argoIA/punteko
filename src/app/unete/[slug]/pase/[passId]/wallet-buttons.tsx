"use client";

import { useEffect, useState } from "react";
import { PendingNotice } from "@/components/pending-notice";
import { WALLET_PASS_READY_COOKIE } from "@/lib/wallet/wallet-pass-ready-cookie";
import appleWalletBadge from "./add-to-apple-wallet.svg";
import googleWalletBadge from "./add-to-google-wallet.svg";
import { WalletLink } from "./wallet-link";
import { WalletReadyNotice } from "./wallet-ready-notice";

const RETRY_AFTER_MS = 15_000;
const COOKIE_CHECK_INTERVAL_MS = 300;

type WalletStatus = "idle" | "preparing" | "ready";

type WalletButtonsProps = {
  passId: string;
};

function hasPassReadyCookie() {
  return document.cookie.split("; ").some((cookie) => cookie.startsWith(`${WALLET_PASS_READY_COOKIE}=`));
}

function clearPassReadyCookie() {
  document.cookie = `${WALLET_PASS_READY_COOKIE}=; Path=/; Max-Age=0`;
}

export function WalletButtons({ passId }: WalletButtonsProps) {
  const [status, setStatus] = useState<WalletStatus>("idle");
  const isPreparing = status === "preparing";

  useEffect(() => {
    if (!isPreparing) {
      return;
    }

    const showReady = () => {
      clearPassReadyCookie();
      setStatus("ready");
    };
    const showReadyWhenVisible = () => {
      if (document.visibilityState === "visible") {
        showReady();
      }
    };
    const showReadyWhenCookieArrives = () => {
      if (hasPassReadyCookie()) {
        showReady();
      }
    };
    const cookieCheck = setInterval(showReadyWhenCookieArrives, COOKIE_CHECK_INTERVAL_MS);
    const retryTimeout = setTimeout(() => setStatus("idle"), RETRY_AFTER_MS);
    window.addEventListener("pageshow", showReady);
    document.addEventListener("visibilitychange", showReadyWhenVisible);

    return () => {
      clearInterval(cookieCheck);
      clearTimeout(retryTimeout);
      window.removeEventListener("pageshow", showReady);
      document.removeEventListener("visibilitychange", showReadyWhenVisible);
    };
  }, [isPreparing]);

  const startPreparing = () => {
    clearPassReadyCookie();
    setStatus("preparing");
  };

  return (
    <div className="mt-12">
      {status === "ready" && <WalletReadyNotice />}
      <div className="grid">
        <div
          className={`col-start-1 row-start-1 flex flex-wrap justify-center gap-x-2 gap-y-3 ${isPreparing ? "invisible" : ""}`}
        >
          <WalletLink
            href={`/api/wallet/apple/${passId}`}
            badge={appleWalletBadge}
            label="Añadir a Cartera de Apple"
            onClick={startPreparing}
          />
          <WalletLink
            href={`/api/wallet/google/${passId}`}
            badge={googleWalletBadge}
            label="Añadir a Google Wallet"
            onClick={startPreparing}
          />
        </div>
        {isPreparing && (
          <div className="col-start-1 row-start-1 flex items-center justify-center">
            <PendingNotice label="Preparando tu tarjeta…" />
          </div>
        )}
      </div>
    </div>
  );
}
