import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { WalletLink } from "./wallet-link";

const INVALID_UUID = "22P02";

type CustomerPass = {
  id: string;
  customer: { name: string };
};

async function findCustomerPass(slug: string, passId: string) {
  const { data, error } = await createAdminClient()
    .from("pass")
    .select("id, customer!inner(name, business!inner(slug))")
    .eq("id", passId)
    .eq("customer.business.slug", slug)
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
    <main className="mx-auto flex w-full max-w-md flex-col px-5 py-12">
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
  const { id, customer } = await findCustomerPass(slug, passId);

  return (
    <>
      <h1 className="text-center text-2xl font-semibold text-neutral-900">
        ¡Tu tarjeta está lista, {customer.name}!
      </h1>
      <p className="mt-3 mb-8 text-center text-base text-neutral-600">
        Añádela a tu móvil para empezar a acumular sellos.
      </p>
      <div className="flex flex-col gap-3">
        <WalletLink href={`/api/wallet/apple/${id}`}>Añadir a Apple Wallet</WalletLink>
        <WalletLink href={`/api/wallet/google/${id}`}>Guardar en Google Wallet</WalletLink>
      </div>
    </>
  );
}
