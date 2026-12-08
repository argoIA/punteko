import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { PassActionForm } from "@/components/pass-action-form";
import { PassLoading } from "@/components/pass-loading";
import { ResetOnVisit } from "@/components/reset-on-visit";
import { findOwnerPass } from "@/lib/passes/find-owner-pass";
import { stampPass } from "./actions";

export const metadata: Metadata = {
  title: "Sellar | Punteko",
};

type StampPageProps = PageProps<"/dashboard/stamp/[passId]">;

export default function StampPage({ params }: StampPageProps) {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-7">
        <Suspense fallback={<PassLoading />}>
          <StampConfirmation params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function StampConfirmation({ params }: Pick<StampPageProps, "params">) {
  const { passId } = await params;
  const { pass, customerName } = await findOwnerPass(passId);

  return (
    <ResetOnVisit>
      <PassActionForm
        action={stampPass.bind(null, passId)}
        confirmLabel="Confirmar"
        pendingLabel="Sellando tarjeta…"
        cancelLabel="Cancelar sellado"
        scanHref="/dashboard/scan?action=stamp"
      >
        <h1 className="text-3xl font-semibold tracking-tight">{customerName}</h1>
        <p className="mt-1.5 text-lg text-neutral-600">
          Actualmente tiene {pass.stampCount} de {pass.stampsRequired} sellos
        </p>
        <p className="mt-10 text-7xl font-semibold tracking-tighter whitespace-nowrap text-green-11">+1 sello</p>
      </PassActionForm>
    </ResetOnVisit>
  );
}
