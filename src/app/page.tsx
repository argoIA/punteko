import Link from "next/link";
import { LogoLink } from "@/components/LogoLink";
import { SITE_DESCRIPTION } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

const SUPPORT_EMAIL = "contacto@punteko.com";

export default function Home() {
  return (
    <>
      <div className="flex flex-1 flex-col bg-canvas px-5 pt-[env(safe-area-inset-top)] pb-[max(env(safe-area-inset-bottom),2rem)]">
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-5 text-center">
          <LogoLink href="/" />
          <p className="text-lg text-balance text-neutral-600">
            {SITE_DESCRIPTION}
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-base font-medium text-neutral-900 underline underline-offset-4"
          >
            {SUPPORT_EMAIL}
          </a>
        </main>
        <footer className="flex flex-col items-center gap-2 text-center text-sm text-neutral-500">
          <p>
            ¿Tienes un negocio?{" "}
            <Link
              href="/login"
              className="font-medium text-neutral-900 underline underline-offset-4"
            >
              Entrar
            </Link>
          </p>
          <Link href="/legal" className="underline underline-offset-4">
            Aviso legal y privacidad
          </Link>
        </footer>
      </div>
      <Analytics />
    </>
  );
}
