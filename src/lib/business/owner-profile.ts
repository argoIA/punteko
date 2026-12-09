import { createOwnerClient } from "@/lib/supabase/server";

export type OwnerProfile = {
  businessName: string;
  email: string;
};

export async function getOwnerProfile(): Promise<OwnerProfile> {
  const supabase = await createOwnerClient();
  const [{ data: business }, { data: claims }] = await Promise.all([
    supabase.from("business").select("name").limit(1).single<{ name: string }>().throwOnError(),
    supabase.auth.getClaims(),
  ]);

  return { businessName: business.name, email: claims?.claims.email ?? "" };
}
