import { BigLink } from "@/components/big-link";
import { CameraOffIcon } from "@/components/camera-off-icon";
import { ErrorNotice } from "@/components/error-notice";
import { ScanHeader } from "./scan-header";

export function CameraError() {
  return (
    <>
      <ScanHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-5 px-5 pb-16">
        <CameraOffIcon className="size-14" />
        <ErrorNotice title="Necesitamos la cámara para leer las tarjetas">
          Actívala en los ajustes del móvil
        </ErrorNotice>
        <BigLink href="/dashboard/customers" variant="primary" label="Buscar en clientes" />
      </main>
    </>
  );
}
