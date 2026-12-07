import { redirect } from "next/navigation";
import { createOwnerClient } from "@/lib/supabase/server";

export async function requireOwnerSession(): Promise<void> {
  const supabase = await createOwnerClient();
  const { data } = await supabase.auth.getClaims();

  if (!data) {
    redirect("/entrar");
  }
}
