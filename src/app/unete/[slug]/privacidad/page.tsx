import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { PrivacyPolicy } from "./ui/PrivacyPolicy";

type BusinessLegalDetails = {
  name: string;
  legal_name: string | null;
  legal_address: string | null;
};

async function findBusiness(slug: string) {
  const { data, error } = await createAdminClient()
    .from("business")
    .select("name, legal_name, legal_address")
    .eq("slug", slug)
    .maybeSingle<BusinessLegalDetails>();

  if (error) {
    throw error;
  }

  return data;
}

export default function PrivacyPage({ params }: PageProps<"/unete/[slug]/privacidad">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col px-5 py-12">
      <Suspense>
        <BusinessPrivacyPolicy params={params} />
      </Suspense>
    </main>
  );
}

async function BusinessPrivacyPolicy({
  params,
}: Pick<PageProps<"/unete/[slug]/privacidad">, "params">) {
  const { slug } = await params;
  const business = await findBusiness(slug);
  const contactEmail = process.env.PRIVACY_EMAIL;

  if (!business?.legal_name || !business.legal_address || !contactEmail) {
    notFound();
  }

  return (
    <PrivacyPolicy
      businessName={business.name}
      legalName={business.legal_name}
      legalAddress={business.legal_address}
      contactEmail={contactEmail}
    />
  );
}
