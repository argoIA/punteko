"use server";

import { redirect } from "next/navigation";
import { normalizeEmail } from "@/domain/email";
import { createOwnerClient } from "@/lib/supabase/server";

export async function sendCode(formData: FormData): Promise<string> {
  const email = normalizeEmail(String(formData.get("email")));
  const supabase = await createOwnerClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false },
  });

  if (error) {
    console.error("Login code not sent:", error.code);
  }

  return email;
}

export async function verifyCode(
  email: string,
  _previousError: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  const supabase = await createOwnerClient();
  const { error } = await supabase.auth.verifyOtp({
    email,
    token: String(formData.get("code")).replace(/\s/g, ""),
    type: "email",
  });

  if (error) {
    return "El código no es correcto o ha caducado";
  }

  redirect("/panel");
}
