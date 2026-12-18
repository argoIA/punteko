"use client";

import type { MouseEvent, ReactNode, Ref, SyntheticEvent } from "react";

type DialogProps = {
  ref: Ref<HTMLDialogElement>;
  titleId: string;
  isLocked: boolean;
  onClose?: () => void;
  children: ReactNode;
};

export function openDialog(dialog: HTMLDialogElement | null) {
  dialog?.showModal();
  dialog?.querySelector<HTMLElement>("[data-initial-focus]")?.focus();
}

export function Dialog({ ref, titleId, isLocked, onClose, children }: DialogProps) {
  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && !isLocked) {
      event.currentTarget.close();
    }
  };

  const keepOpenWhileLocked = (event: SyntheticEvent) => {
    if (isLocked) {
      event.preventDefault();
    }
  };

  return (
    <dialog
      ref={ref}
      onClick={closeOnBackdropClick}
      onCancel={keepOpenWhileLocked}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2.5rem)] max-w-96 overscroll-contain rounded-2xl bg-bg p-0 text-text shadow-[0_16px_40px_rgb(0_0_0/16%)] backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-overlay"
    >
      <div className="p-6">{children}</div>
    </dialog>
  );
}
