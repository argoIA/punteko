"use server";

import { redirect } from "next/navigation";
import { createOwnerClient } from "@/lib/supabase/server";

export async function logOut() {
  const supabase = await createOwnerClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/entrar");
}
