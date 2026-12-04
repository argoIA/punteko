import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { logOut } from "./actions";

export const metadata: Metadata = {
  title: "Panel · Punteko",
};

export default function PanelPage() {
  return (
    <>
      <Header>
        <div className="flex items-center gap-5">
          <form action={logOut}>
            <button type="submit" className="h-11 text-sm font-medium underline">
              Salir
            </button>
          </form>
          <Link
            href="/panel/escanear"
            className="flex h-11 items-center rounded-md bg-neutral-900 px-5 text-sm font-semibold text-white"
          >
            Escanear
          </Link>
        </div>
      </Header>
      <main className="mx-auto w-full max-w-md px-5 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Panel</h1>
      </main>
    </>
  );
}
