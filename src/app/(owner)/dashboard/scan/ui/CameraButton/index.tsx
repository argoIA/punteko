import Link from "next/link";
import { CloseIcon } from "@/components/icons/CloseIcon";

export function CameraButton() {
  return (
    <Link
      href="/dashboard"
      className="flex h-11 items-center gap-1.5 rounded-full bg-overlay pr-4 pl-3 text-base font-semibold text-on-primary hover:bg-text/55 active:scale-96 active:bg-text/70"
    >
      <CloseIcon className="size-5 stroke-[2.25]" />
      Salir
    </Link>
  );
}
