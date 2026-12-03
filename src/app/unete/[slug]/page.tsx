import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { RegistrationForm } from "./registration-form";

async function ensureJoinableBusiness(slug: string) {
  const { data, error } = await createAdminClient()
    .from("program")
    .select("id, business!inner(slug)")
    .eq("business.slug", slug)
    .eq("is_default", true)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    notFound();
  }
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
  await ensureJoinableBusiness(slug);

  return <RegistrationForm />;
}
