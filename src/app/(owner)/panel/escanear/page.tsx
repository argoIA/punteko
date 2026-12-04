import type { Metadata } from "next";
import Link from "next/link";
import { GiftIcon } from "@/components/gift-icon";
import { Header } from "@/components/header";
import { StampIcon } from "@/components/stamp-icon";

export const metadata: Metadata = {
  title: "Escanear · Punteko",
};

const ACTION_CLASS = "flex h-28 items-center gap-4 rounded-xl px-6 text-3xl font-semibold tracking-tight";

export default function ScanPage() {
  return (
    <>
      <Header>
        <Link href="/panel" className="flex h-11 items-center text-sm font-medium underline">
          Volver al panel
        </Link>
      </Header>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-3 px-5 pb-16">
        <h1 className="sr-only">Escanear</h1>
        <Link href="/panel/escanear?accion=sellar" className={`${ACTION_CLASS} bg-green-9 text-white`}>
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
