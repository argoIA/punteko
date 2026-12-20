import { AlertIcon } from "@/components/icons/AlertIcon";
import { ButtonLink } from "@/components/ButtonLink";
import { Header } from "@/components/Header";
import { Notice } from "@/components/Notice";

export default function PassNotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-5 pb-24">
        <Notice variant="danger" icon={<AlertIcon className="stroke-2" />} title="Esta tarjeta no es de tu negocio" />
        <ButtonLink href="/dashboard/scan">Escanear otra</ButtonLink>
      </main>
    </>
  );
}
