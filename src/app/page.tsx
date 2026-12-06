import Link from "next/link";
import { Logo } from "@/components/logo";

const SUPPORT_EMAIL = "contacto@punteko.com";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-canvas px-5 pt-[env(safe-area-inset-top)] pb-[max(env(safe-area-inset-bottom),2rem)]">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-5 text-center">
        <Logo />
        <p className="text-lg text-balance text-neutral-600">
          Tarjetas de sellos en Apple Wallet y Google Wallet para cafeterías y restaurantes.
        </p>
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-base font-medium text-neutral-900 underline underline-offset-4">
          {SUPPORT_EMAIL}
        </a>
      </main>
      <footer className="text-center text-sm text-neutral-500">
        ¿Tienes un negocio?{" "}
        <Link href="/entrar" className="font-medium text-neutral-900 underline underline-offset-4">
          Entrar
        </Link>
      </footer>
    </div>
  );
}
