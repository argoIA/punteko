import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { PassActionForm } from "@/components/pass-action-form";
import { PassHeading } from "@/components/pass-heading";
import { PassLoading } from "@/components/pass-loading";
import { ResetOnVisit } from "@/components/reset-on-visit";
import { StampProgress } from "@/components/stamp-progress";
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
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-8 pb-10">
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
        confirmLabel={`Dar 1 sello a ${customerName}`}
        pendingLabel={`Dando sello a ${customerName}…`}
      >
        <PassHeading eyebrow="Sellar tarjeta" customerName={customerName} />
        <StampProgress stampCount={pass.stampCount} stampsRequired={pass.stampsRequired} highlight="next" />
      </PassActionForm>
    </ResetOnVisit>
  );
}
