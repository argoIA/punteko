import { BigLink } from "@/components/big-link";
import { Header } from "@/components/header";

export default function PassNotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-5 pb-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">Esta tarjeta no es de tu negocio</h1>
        <BigLink href="/panel/escanear" variant="primary" label="Escanear otra" />
      </main>
    </>
  );
}
