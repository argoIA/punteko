"use client";

import { useRef, type MouseEvent } from "react";
import { logOut } from "../actions";

export function LogoutButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="h-11 text-sm font-medium underline"
      >
        Salir
      </button>
      <dialog
        ref={dialogRef}
        onClick={closeOnBackdropClick}
        aria-labelledby="logout-title"
        className="m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-xl bg-white p-0 text-neutral-900 shadow-xl backdrop:bg-black/40"
      >
        <div className="p-6">
          <h2 id="logout-title" className="text-lg font-semibold tracking-tight">
            ¿Quieres cerrar la sesión?
          </h2>
          <p className="mt-1 text-sm text-neutral-500">Tendrás que pedir un código nuevo para volver a entrar.</p>
          <form action={logOut} className="mt-6 flex flex-col gap-2">
            <button type="submit" className="h-12 rounded-lg bg-red-9 text-base font-semibold text-white">
              Cerrar sesión
            </button>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="h-12 rounded-lg border border-neutral-300 text-base font-semibold"
            >
              Cancelar
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
