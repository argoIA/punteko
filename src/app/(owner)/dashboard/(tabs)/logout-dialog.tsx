"use client";

import { useTransition, type Ref } from "react";
import { Button } from "@/components/button";
import { Dialog, focusOnOpen } from "@/components/dialog";
import { logOut } from "../actions";

type LogoutDialogProps = {
  ref: Ref<HTMLDialogElement>;
};

export function LogoutDialog({ ref }: LogoutDialogProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <Dialog ref={ref} titleId="logout-title" isLocked={isPending}>
      <div className="flex flex-col gap-6">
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
            ref={focusOnOpen}
            disabled={isPending}
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            Cancelar
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
