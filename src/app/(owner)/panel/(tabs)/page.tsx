import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel · Punteko",
};

export default function PanelPage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Panel</h1>
    </main>
  );
}
