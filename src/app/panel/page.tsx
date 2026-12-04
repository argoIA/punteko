import type { Metadata } from "next";
import { logOut } from "./actions";

export const metadata: Metadata = {
  title: "Panel · Punteko",
};

export default function PanelPage() {
  return (
    <main className="mx-auto flex w-full max-w-md items-center justify-between px-5 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Panel</h1>
      <form action={logOut}>
        <button type="submit" className="h-11 text-sm font-medium underline">
          Salir
        </button>
      </form>
    </main>
  );
}
