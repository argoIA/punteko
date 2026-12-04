import type { Metadata } from "next";
import { Header } from "@/components/header";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Entrar · Punteko",
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-[16vh]">
        <LoginForm />
      </main>
    </>
  );
}
