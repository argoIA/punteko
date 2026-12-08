import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Entra en tu panel | Punteko",
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-[16vh]">
        <LoginForm />
      </main>
      <footer className="px-5 pb-8 text-center text-sm text-text-muted">
        <Link href="/legal" className="underline underline-offset-4">
          Aviso legal y privacidad
        </Link>
      </footer>
    </>
  );
}
