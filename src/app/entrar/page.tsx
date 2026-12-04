import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Entrar · Punteko",
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-8">
      <p className="text-lg font-bold tracking-wider">PUNTEKO</p>
      <h1 className="text-2xl font-semibold tracking-tight">Entra en tu panel</h1>
      <LoginForm />
    </main>
  );
}
