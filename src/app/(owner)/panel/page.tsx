import type { Metadata } from "next";
import { Header } from "@/components/header";
import { logOut } from "./actions";

export const metadata: Metadata = {
  title: "Panel · Punteko",
};

export default function PanelPage() {
  return (
    <>
      <Header>
        <form action={logOut}>
          <button type="submit" className="h-11 text-sm font-medium underline">
            Salir
          </button>
        </form>
      </Header>
      <main className="mx-auto w-full max-w-md px-5 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Panel</h1>
      </main>
    </>
  );
}
