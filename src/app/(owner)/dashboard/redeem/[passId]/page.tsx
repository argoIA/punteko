import type { Metadata } from "next";
import { Suspense } from "react";
import { GiftIcon } from "@/components/gift-icon";
import { Header } from "@/components/header";
import { PassActionForm } from "@/components/pass-action-form";
import { PassLoading } from "@/components/pass-loading";
import { ResetOnVisit } from "@/components/reset-on-visit";
import { findOwnerPass } from "@/lib/passes/find-owner-pass";
import { redeemPass } from "./actions";

export const metadata: Metadata = {
  title: "Canjear | Punteko",
};

type RedeemPageProps = PageProps<"/dashboard/redeem/[passId]">;

export default function RedeemPage({ params }: RedeemPageProps) {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-7">
        <Suspense fallback={<PassLoading />}>
          <RedeemConfirmation params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function RedeemConfirmation({ params }: Pick<RedeemPageProps, "params">) {
  const { passId } = await params;
  const { pass, customerName, reward } = await findOwnerPass(passId);

  return (
    <ResetOnVisit>
      <PassActionForm
        action={redeemPass.bind(null, passId)}
        confirmLabel="Confirmar canje"
        pendingLabel="Canjeando tarjeta…"
        cancelLabel="Cancelar canje"
        scanHref="/dashboard/scan?action=redeem"
      >
        <h1 className="text-3xl font-semibold tracking-tight">{customerName}</h1>
        <p className="mt-1.5 text-lg text-neutral-600">
          Tiene {pass.stampCount} de {pass.stampsRequired} sellos
        </p>
        <GiftIcon className="mt-10 size-14 text-green-11" />
        <p className="mt-3 text-6xl font-semibold tracking-tighter text-balance text-green-11">{reward.description}</p>
        <p className="mt-5 text-lg text-neutral-600">La tarjeta volverá a 0 sellos</p>
      </PassActionForm>
    </ResetOnVisit>
  );
}
