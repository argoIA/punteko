"use client";

import { useEffect, useState } from "react";
import { WALLET_PASS_READY_COOKIE } from "@/lib/wallet/wallet-pass-ready-cookie";

const GIVE_UP_AFTER_MS = 15_000;
const COOKIE_CHECK_INTERVAL_MS = 300;

export type WalletPassStatus = "idle" | "loading" | "ready" | "failed";

function hasPassReadyCookie() {
  return document.cookie.split("; ").some((cookie) => cookie.startsWith(`${WALLET_PASS_READY_COOKIE}=`));
}

function clearPassReadyCookie() {
  document.cookie = `${WALLET_PASS_READY_COOKIE}=; Path=/; Max-Age=0`;
}

export function useWalletPassStatus() {
  const [status, setStatus] = useState<WalletPassStatus>("idle");
  const isLoading = status === "loading";

  useEffect(() => {
    if (!isLoading) {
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
    const giveUpTimeout = setTimeout(() => setStatus("failed"), GIVE_UP_AFTER_MS);
    window.addEventListener("pageshow", showReady);
    document.addEventListener("visibilitychange", showReadyWhenVisible);

    return () => {
      clearInterval(cookieCheck);
      clearTimeout(giveUpTimeout);
      window.removeEventListener("pageshow", showReady);
      document.removeEventListener("visibilitychange", showReadyWhenVisible);
    };
  }, [isLoading]);

  const startLoading = () => {
    clearPassReadyCookie();
    setStatus("loading");
  };

  const retry = () => setStatus("idle");

  return { status, startLoading, retry };
}
