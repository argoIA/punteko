import Link from "next/link";
import { Header } from "@/components/Header";

export default function LoginLayout({ children }: LayoutProps<"/login">) {
  return (
    <>
      <Header homeHref="/" />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-[16vh]">{children}</main>
      <footer className="px-5 pb-8 text-center text-sm text-text-muted">
        <Link href="/legal" className="underline underline-offset-4">
          Aviso legal y privacidad
        </Link>
      </footer>
    </>
  );
}
