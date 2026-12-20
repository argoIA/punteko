"use client";

import { useRef } from "react";
import { Avatar } from "@/components/Avatar";
import { openDialog } from "@/components/Dialog";
import { LogoutIcon } from "@/components/icons/LogoutIcon";
import { LogoutDialog } from "../LogoutDialog";

type ProfileMenuProps = {
  businessName: string;
  email: string;
};

const POPOVER_ID = "profile-menu";

export function ProfileMenu({ businessName, email }: ProfileMenuProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const confirmLogout = () => {
    popoverRef.current?.hidePopover();
    openDialog(dialogRef.current);
  };

  return (
    <>
      <button
        type="button"
        popoverTarget={POPOVER_ID}
        aria-label={`Abrir menú de ${businessName}`}
        className="group flex size-11 cursor-pointer items-center justify-center rounded-full"
      >
        <Avatar
          name={businessName}
          className="transition group-hover:ring-3 group-hover:ring-surface-hover group-active:scale-96 group-active:ring-surface-active"
        />
      </button>
      <div
        ref={popoverRef}
        id={POPOVER_ID}
        popover="auto"
        className="w-62 rounded-control border border-border bg-bg p-1 text-text shadow-[0_8px_24px_rgb(0_0_0/8%)] supports-[position-area:block-end]:inset-auto supports-[position-area:block-end]:m-0 supports-[position-area:block-end]:mt-1 supports-[position-area:block-end]:[position-area:block-end_span-inline-start] supports-[position-area:block-end]:[position-try-fallbacks:flip-block]"
      >
        <div className="flex flex-col gap-0.5 px-3 pt-2.5 pb-3">
          <p className="truncate text-sm font-semibold">{businessName}</p>
          <p className="truncate text-[13px] text-text-muted">{email}</p>
        </div>
        <hr aria-hidden="true" className="-mx-1 mb-1 border-border" />
        <button
          type="button"
          onClick={confirmLogout}
          className="flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-field px-3 text-sm font-medium text-danger-text hover:bg-red-a2 active:bg-red-a4"
        >
          <LogoutIcon className="size-4.5" />
          Cerrar sesión
        </button>
      </div>
      <LogoutDialog ref={dialogRef} />
    </>
  );
}
