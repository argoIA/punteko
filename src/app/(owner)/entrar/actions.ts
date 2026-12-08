"use server";

import { redirect } from "next/navigation";
import { normalizeEmail } from "@/domain/email";
import { clearLoginCode, readLoginCode, saveLoginCode } from "@/lib/auth/login-code-cookie";
import { createOwnerClient } from "@/lib/supabase/server";

const LOGIN_PATH = "/entrar";
const CODE_PATH = "/entrar/codigo";

const SEND_ERRORS: Record<string, string> = {
  otp_disabled: "No hay ninguna cuenta con este email",
  over_email_send_rate_limit: "Espera un minuto antes de pedir otro código",
};

export type RequestCodeResult = {
  email: string;
  error?: string;
};

export type ResendCodeResult = {
  error?: string;
  sentAt?: string;
};

async function sendCode(email: string): Promise<string | undefined> {
  const supabase = await createOwnerClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false },
  });

  if (error) {
    console.error("Login code not sent:", error.code);
    return SEND_ERRORS[error.code ?? ""] ?? "No hemos podido enviar el código. Inténtalo de nuevo";
  }

  await saveLoginCode(email, new Date());
}

export async function requestCode(typedEmail: string): Promise<RequestCodeResult> {
  const email = normalizeEmail(typedEmail);
  const error = await sendCode(email);

  if (error) {
    return { email, error };
  }

  redirect(CODE_PATH);
}

export async function resendCode(): Promise<ResendCodeResult> {
  const loginCode = await readLoginCode();
  if (!loginCode) {
    redirect(LOGIN_PATH);
  }

  const error = await sendCode(loginCode.email);
  return error ? { error } : { sentAt: new Date().toISOString() };
}

export async function verifyCode(code: string): Promise<string | undefined> {
  const loginCode = await readLoginCode();
  if (!loginCode) {
    redirect(LOGIN_PATH);
  }

  const supabase = await createOwnerClient();
  const { error } = await supabase.auth.verifyOtp({ email: loginCode.email, token: code, type: "email" });

  if (error) {
    return "El código no es correcto o ha caducado";
  }

  await clearLoginCode();
}

export async function changeEmail(): Promise<void> {
  await clearLoginCode();
  redirect(LOGIN_PATH);
}
