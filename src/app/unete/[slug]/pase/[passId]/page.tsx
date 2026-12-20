import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { PassWallet } from "./ui/PassWallet";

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
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-8 px-5 pt-6 pb-10">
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
  const [firstName = customer.name] = customer.name.split(" ");

  return (
    <>
      {program.logo_url && (
        <Image
          src={program.logo_url}
          alt={program.name}
          width={144}
          height={144}
          loading="eager"
          className="mx-auto"
        />
      )}
      <PassWallet
        passId={id}
        firstName={firstName}
        businessName={customer.business.name}
        color={customer.business.button_color}
        reward={program.reward[0].description}
        stampsRequired={program.stamps_required}
      />
    </>
  );
}
