"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { BackIcon } from "@/components/back-icon";
import { ErrorNotice } from "@/components/error-notice";
import { PendingNotice } from "@/components/pending-notice";
import { openScannedPass } from "./actions";
import { CameraError } from "./camera-error";
import { ScanFrame } from "./scan-frame";
import { useQrScanner } from "./use-qr-scanner";
import { useWakeLock } from "./use-wake-lock";

export function Scanner() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { video, isCameraBlocked } = useQrScanner((content) =>
    startTransition(async () => {
      const result = await openScannedPass(content);
      if (result.kind === "valid") {
        router.push(result.href);
        return;
      }
      setError(result.message);
    }),
  );
  useWakeLock(!isCameraBlocked);

  if (isCameraBlocked) {
    return <CameraError />;
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-neutral-900 pt-[env(safe-area-inset-top)] pr-[calc(1.25rem+env(safe-area-inset-right))] pb-[calc(1.75rem+env(safe-area-inset-bottom))] pl-[calc(1.25rem+env(safe-area-inset-left))] text-white">
      <video ref={video} muted playsInline className="absolute inset-0 size-full object-cover" />
      <div className="relative flex items-center justify-between pt-4">
        <h1 className="text-3xl font-semibold tracking-tight text-shadow-md">Escanear</h1>
        <Link
          href="/dashboard"
          className="flex h-12 items-center gap-1 rounded-lg border border-white/25 bg-black/30 pr-4 pl-2.5 text-sm font-semibold inset-shadow-2xs inset-shadow-white/20 backdrop-blur-xl"
        >
          <BackIcon className="size-5" />
          Volver al panel
        </Link>
      </div>
      <div className="relative flex flex-1 items-center justify-center">
        <ScanFrame />
      </div>
      <div className="relative flex min-h-22 flex-col justify-center text-center text-lg font-medium text-balance">
        {isPending ? (
          <div className="text-shadow-md">
            <PendingNotice label="Buscando tarjeta…" />
          </div>
        ) : error ? (
          <div className="rounded-xl bg-white/85 text-left backdrop-blur-xl">
            <ErrorNotice title={error} />
          </div>
        ) : (
          <p className="text-shadow-md">Apunta la cámara al QR de la tarjeta</p>
        )}
      </div>
    </main>
  );
}
