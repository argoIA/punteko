import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HandIcon } from "@/components/hand-icon";
import { HighlightFrame } from "@/components/highlight-frame";
import { RewardSummary } from "@/components/reward-summary";
import { createAdminClient } from "@/lib/supabase/admin";
import appleWalletBadge from "./add-to-apple-wallet.svg";
import googleWalletBadge from "./add-to-google-wallet.svg";
import { WalletLink } from "./wallet-link";

const INVALID_UUID = "22P02";

type CustomerPass = {
  id: string;
  customer: { name: string; business: { name: string; button_color: string } };
  program: {
    name: string;
    logo_url: string;
    stamps_required: number;
    reward: [{ description: string }];
  };
};

async function findCustomerPass(slug: string, passId: string) {
  const { data, error } = await createAdminClient()
    .from("pass")
    .select(
      `id, customer!inner(name, business!inner(name, slug, button_color)),
      program(name, logo_url, stamps_required, reward(description))`,
    )
    .eq("id", passId)
    .eq("customer.business.slug", slug)
    .order("created_at", { referencedTable: "program.reward" })
    .limit(1, { referencedTable: "program.reward" })
    .maybeSingle<CustomerPass>();

  if (error && error.code !== INVALID_UUID) {
    throw error;
  }

  if (!data) {
    notFound();
  }

  return data;
}

export default function PassPage({ params }: PageProps<"/unete/[slug]/pase/[passId]">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col px-5 py-8">
      <Suspense>
        <PassConfirmation params={params} />
      </Suspense>
    </main>
  );
}

async function PassConfirmation({
  params,
}: Pick<PageProps<"/unete/[slug]/pase/[passId]">, "params">) {
  const { slug, passId } = await params;
  const { id, customer, program } = await findCustomerPass(slug, passId);
  const [firstName] = customer.name.split(" ");

  return (
    <>
      {program.logo_url && (
        <Image
          src={program.logo_url}
          alt={program.name}
          width={180}
          height={180}
          loading="eager"
          className="mx-auto mb-12"
        />
      )}
      <h1 className="text-center text-2xl font-semibold text-balance text-neutral-900">
        <HandIcon className="mr-1.5 inline-block size-7 origin-[55%_88%] animate-wave align-[-0.2em] motion-reduce:animate-none" />
        ¡Hola, {firstName}!
      </h1>
      <p className="mt-1 mb-6 text-center text-base text-neutral-600">
        Tu tarjeta de {customer.business.name} está lista.
      </p>
      <HighlightFrame color={customer.business.button_color}>
        <RewardSummary
          description={program.reward[0].description}
          stampsRequired={program.stamps_required}
        />
        <div className="mt-12 flex flex-wrap justify-center gap-x-2 gap-y-3">
          <WalletLink
            href={`/api/wallet/apple/${id}`}
            badge={appleWalletBadge}
            label="Añadir a Cartera de Apple"
          />
          <WalletLink
            href={`/api/wallet/google/${id}`}
            badge={googleWalletBadge}
            label="Añadir a Google Wallet"
          />
        </div>
      </HighlightFrame>
    </>
  );
}
