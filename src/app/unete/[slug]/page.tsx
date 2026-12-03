import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { RegistrationForm } from "./registration-form";
import Image from "next/image";

async function ensureJoinableBusiness(slug: string) {
  const { data, error } = await createAdminClient()
    .from("program")
    .select("id, name, business!inner(slug), logo_url")
    .eq("business.slug", slug)
    .eq("is_default", true)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    notFound();
  }

  return data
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
  const {name, logo_url = ""} = await ensureJoinableBusiness(slug);

  return (
    <div>
      {logo_url ? (
      <Image src={logo_url} alt={name} width={400} height={400}/>
      ) : null}

      <RegistrationForm />
    </div>

  )
}
