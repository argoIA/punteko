import { useEffect } from "react";

export function useWakeLock(isEnabled: boolean) {
  useEffect(() => {
    if (!isEnabled || !("wakeLock" in navigator)) {
      return;
    }

    let lock = Promise.resolve<WakeLockSentinel | null>(null);

    const keepScreenOn = () => {
      lock = navigator.wakeLock.request("screen").catch(() => null);
    };

    const keepScreenOnWhenVisible = () => {
      if (!document.hidden) {
        keepScreenOn();
      }
    };

    keepScreenOn();
    document.addEventListener("visibilitychange", keepScreenOnWhenVisible);

    return () => {
      document.removeEventListener("visibilitychange", keepScreenOnWhenVisible);
      lock.then((sentinel) => sentinel?.release());
    };
  }, [isEnabled]);
}
