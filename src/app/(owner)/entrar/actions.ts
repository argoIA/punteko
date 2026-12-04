"use server";

import { redirect } from "next/navigation";
import { normalizeEmail } from "@/domain/email";
import { createOwnerClient } from "@/lib/supabase/server";

const SEND_ERRORS: Record<string, string> = {
  otp_disabled: "No hay ninguna cuenta con este email",
  over_email_send_rate_limit: "Espera un minuto antes de pedir otro código",
};

export type SendCodeResult = {
  email: string;
  error?: string;
};

export async function sendCode(typedEmail: string): Promise<SendCodeResult> {
  const email = normalizeEmail(typedEmail);
  const supabase = await createOwnerClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false },
  });

  if (error) {
    console.error("Login code not sent:", error.code);
    return {
      email,
      error: SEND_ERRORS[error.code ?? ""] ?? "No hemos podido enviar el código. Inténtalo de nuevo",
    };
  }

  return { email };
}

export async function verifyCode(email: string, code: string): Promise<string> {
  const supabase = await createOwnerClient();
  const { error } = await supabase.auth.verifyOtp({ email, token: code, type: "email" });

  if (error) {
    return "El código no es correcto o ha caducado";
  }

  redirect("/panel/escanear");
}
