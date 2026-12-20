import type { Metadata } from "next";
import { LegalNoticeSection } from "./ui/LegalNoticeSection";
import { PrivacySections } from "./ui/PrivacySections";

export const metadata: Metadata = {
  title: "Aviso legal y privacidad | Punteko",
};

export default function LegalPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col px-5 py-12">
      <article className="flex flex-col gap-10 text-base leading-7 tracking-normal text-neutral-700">
        <header className="flex flex-col">
          <h1 className="mb-4 text-3xl font-semibold text-neutral-900">Aviso legal y privacidad</h1>
          <p className="text-sm leading-6 tracking-normal">Punteko</p>
          <p className="text-sm leading-6 tracking-normal">Última actualización: 6 de diciembre de 2026</p>
        </header>
        <LegalNoticeSection />
        <PrivacySections />
      </article>
    </main>
  );
}
