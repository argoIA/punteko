import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { readLoginCode } from "@/lib/auth/login-code-cookie";
import { CodeForm } from "../code-form";

export const metadata: Metadata = {
  title: "Ingresa el código | Punteko",
};

export default function LoginCodePage() {
  return (
    <Suspense>
      <LoginCodeScreen />
    </Suspense>
  );
}

async function LoginCodeScreen() {
  await connection();
  const loginCode = await readLoginCode();

  if (!loginCode) {
    redirect("/entrar");
  }

  return (
    <CodeForm
      email={loginCode.email}
      sentAt={loginCode.sentAt.toISOString()}
      renderedAt={new Date().toISOString()}
    />
  );
}
