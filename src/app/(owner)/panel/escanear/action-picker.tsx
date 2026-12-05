import Link from "next/link";
import { GiftIcon } from "@/components/gift-icon";
import { StampIcon } from "@/components/stamp-icon";
import { ScanHeader } from "./scan-header";

const ACTION_CLASS = "flex h-28 items-center gap-4 rounded-xl px-6 text-3xl font-semibold tracking-tight";

export function ActionPicker() {
  return (
    <>
      <ScanHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-3 px-5 pb-16">
        <h1 className="sr-only">Escanear</h1>
        <Link href="/panel/escanear?accion=sellar" className={`${ACTION_CLASS} border border-neutral-400 bg-white text-neutral-900`}>
          <StampIcon className="size-8" />
          Sellar
        </Link>
        <Link
          href="/panel/escanear?accion=canjear"
          className={`${ACTION_CLASS} border border-neutral-400 bg-white text-neutral-900`}
        >
          <GiftIcon className="size-8" />
          Canjear
        </Link>
      </main>
    </>
  );
}
