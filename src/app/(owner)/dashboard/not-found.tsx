import { AlertIcon } from "@/components/alert-icon";
import { ButtonLink } from "@/components/button-link";
import { Header } from "@/components/header";
import { Notice } from "@/components/notice";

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
