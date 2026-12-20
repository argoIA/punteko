import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { PassActionForm } from "@/components/pass/PassActionForm";
import { PassHeading } from "@/components/pass/PassHeading";
import { PassLoading } from "@/components/pass/PassLoading";
import { ResetOnVisit } from "@/components/ResetOnVisit";
import { RewardHero } from "@/components/RewardHero";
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
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-8 pb-10">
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
        confirmLabel={`Dar premio a ${customerName}`}
        pendingLabel={`Dando premio a ${customerName}…`}
      >
        <PassHeading eyebrow="Canjear premio" customerName={customerName} />
        <div className="flex flex-col gap-4">
          <RewardHero description={reward.description} />
          <p className="text-base text-text-muted">
            Tiene {pass.stampCount} de {pass.stampsRequired} sellos. Al canjear, su tarjeta vuelve a 0.
          </p>
        </div>
      </PassActionForm>
    </ResetOnVisit>
  );
}
