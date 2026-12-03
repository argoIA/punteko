import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { RegistrationForm } from "./registration-form";

type JoinProgram = {
  name: string;
  logo_url: string;
  business: { name: string; button_color: string };
};

async function findJoinProgram(slug: string) {
  const { data, error } = await createAdminClient()
    .from("program")
    .select("name, logo_url, business!inner(name, button_color)")
    .eq("business.slug", slug)
    .eq("is_default", true)
    .maybeSingle<JoinProgram>();

  if (error) {
    throw error;
  }

  if (!data) {
    notFound();
  }

  return data;
}

export default function JoinPage({ params }: PageProps<"/unete/[slug]">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col px-5 py-8">
      <Suspense>
        <JoinForm params={params} />
      </Suspense>
    </main>
  );
}

async function JoinForm({ params }: Pick<PageProps<"/unete/[slug]">, "params">) {
  const { slug } = await params;
  const { name, logo_url, business } = await findJoinProgram(slug);

  return (
    <>
      {logo_url && (
        <Image src={logo_url} alt={name} width={180} height={180} className="mx-auto mb-8" />
      )}
      <RegistrationForm
        businessName={business.name}
        buttonColor={business.button_color}
        privacyPolicyUrl={`/unete/${slug}/privacidad`}
      />
    </>
  );
}
