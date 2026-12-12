"use client";

import { useTransition, type MouseEvent, type Ref } from "react";
import { Button } from "@/components/button";
import { logOut } from "../actions";

type LogoutDialogProps = {
  ref: Ref<HTMLDialogElement>;
};

export function LogoutDialog({ ref }: LogoutDialogProps) {
  const [isPending, startTransition] = useTransition();

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && !isPending) {
      event.currentTarget.close();
    }
  };

  return (
    <dialog
      ref={ref}
      onClick={closeOnBackdropClick}
      aria-labelledby="logout-title"
      className="m-auto w-[calc(100%-2.5rem)] max-w-96 overscroll-contain rounded-2xl bg-bg p-0 text-text shadow-[0_16px_40px_rgb(0_0_0/16%)] backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-overlay"
    >
      <div className="flex flex-col gap-6 p-6">
        <div className="flex flex-col gap-1.5">
          <h1 id="logout-title" className="text-lg leading-6 font-semibold tracking-tight">
            ¿Quieres cerrar la sesión?
          </h1>
          <p className="text-sm text-text-muted">Tendrás que pedir un código nuevo para volver a entrar.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="danger"
            isPending={isPending}
            pendingLabel="Cerrando sesión"
            onClick={() => startTransition(() => logOut())}
          >
            Cerrar sesión
          </Button>
          <Button
            type="button"
            variant="secondary"
            autoFocus
            disabled={isPending}
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            Cancelar
          </Button>
        </div>
      </div>
    </dialog>
  );
}
