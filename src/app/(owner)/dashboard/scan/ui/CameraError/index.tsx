import { ButtonLink } from "@/components/ButtonLink";
import { CameraOffIcon } from "@/components/icons/CameraOffIcon";
import { Header } from "@/components/Header";
import { Notice } from "@/components/Notice";

export function CameraError() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-5 pb-24">
        <Notice variant="danger" icon={<CameraOffIcon />} title="Necesitamos la cámara para leer las tarjetas">
          Actívala en los ajustes del móvil y vuelve a intentarlo.
        </Notice>
        <ButtonLink href="/dashboard">Volver al panel</ButtonLink>
      </main>
    </>
  );
}
