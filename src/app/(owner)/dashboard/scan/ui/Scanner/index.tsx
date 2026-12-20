"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { openScannedPass } from "../../actions";
import { CameraButton } from "../CameraButton";
import { CameraError } from "../CameraError";
import { ScanFrame } from "../ScanFrame";
import { ScanMessage } from "../ScanMessage";
import type { ScanState } from "../../lib/scan-state";
import { useQrScanner } from "../../lib/use-qr-scanner";
import { useWakeLock } from "../../lib/use-wake-lock";

const VALID_DELAY_MS = 600;
const INVALID_RESET_MS = 3000;

export function Scanner() {
  const router = useRouter();
  const [scan, setScan] = useState<ScanState>({ kind: "default" });
  const { video, isCameraBlocked } = useQrScanner(async (content) => {
    if (scan.kind === "loading" || scan.kind === "valid") {
      return;
    }
    setScan({ kind: "loading" });
    setScan(await openScannedPass(content));
  });
  useWakeLock(!isCameraBlocked);

  useEffect(() => {
    if (scan.kind === "valid") {
      const timer = setTimeout(() => router.push(scan.href), VALID_DELAY_MS);
      return () => clearTimeout(timer);
    }
    if (scan.kind === "invalid") {
      const timer = setTimeout(() => setScan({ kind: "default" }), INVALID_RESET_MS);
      return () => clearTimeout(timer);
    }
  }, [scan, router]);

  if (isCameraBlocked) {
    return <CameraError />;
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-neutral-900 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
      <h1 className="sr-only">Escanear</h1>
      <video ref={video} muted playsInline className="absolute inset-0 size-full object-cover" />
      <div className="relative flex justify-end px-4 pt-4">
        <CameraButton />
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center gap-10 px-4 pb-14">
        <ScanFrame state={scan.kind} />
        <ScanMessage state={scan} />
      </div>
    </main>
  );
}
