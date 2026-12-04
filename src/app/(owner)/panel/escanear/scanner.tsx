"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { BackIcon } from "@/components/back-icon";
import { openScannedPass } from "./actions";
import { CameraError } from "./camera-error";
import { SCAN_ACTIONS, type ScanAction } from "./scan-action";
import { ScanFrame } from "./scan-frame";
import { useQrScanner } from "./use-qr-scanner";

type ScannerProps = {
  action: ScanAction;
};

export function Scanner({ action }: ScannerProps) {
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const { video, isCameraBlocked } = useQrScanner((content) =>
    startTransition(async () => setError(await openScannedPass(action, content))),
  );

  if (isCameraBlocked) {
    return <CameraError />;
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-neutral-900 px-5 pb-7 text-white">
      <video ref={video} muted playsInline className="absolute inset-0 size-full object-cover" />
      <div className="relative flex items-center justify-between pt-4">
        <h1 className="text-3xl font-semibold tracking-tight text-shadow-md">{SCAN_ACTIONS[action]}</h1>
        <Link
          href="/panel/escanear"
          className="flex h-12 items-center gap-1 rounded-lg border border-white/25 bg-black/30 pr-4 pl-2.5 text-sm font-semibold inset-shadow-2xs inset-shadow-white/20 backdrop-blur-xl"
        >
          <BackIcon className="size-5" />
          Cambiar acción
        </Link>
      </div>
      <div className="relative flex flex-1 items-center justify-center">
        <ScanFrame />
      </div>
      <div className="relative flex min-h-22 flex-col justify-center text-center text-lg font-medium text-balance">
        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-white/50 bg-red-3/85 px-5 py-4 text-left text-red-12 inset-shadow-sm inset-shadow-white backdrop-blur-xl"
          >
            {error}
          </p>
        ) : (
          <p className="text-shadow-md">Apunta la cámara al QR de la tarjeta</p>
        )}
      </div>
    </main>
  );
}
