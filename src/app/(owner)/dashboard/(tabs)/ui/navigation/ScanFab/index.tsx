import Link from "next/link";
import { ScanIcon } from "@/components/icons/ScanIcon";

export function ScanFab() {
  return (
    <Link
      href="/dashboard/scan"
      className="fixed right-[calc(1.25rem+env(safe-area-inset-right))] bottom-[calc(1.75rem+env(safe-area-inset-bottom))] z-10 flex h-14 items-center gap-2.5 rounded-control bg-primary pr-5.5 pl-4.5 text-base font-semibold text-on-primary shadow-[0_6px_16px_rgb(35_64_217/32%)] transition-transform hover:bg-primary-hover active:scale-96 active:bg-primary-pressed md:hidden"
    >
      <ScanIcon className="size-6" />
      Escanear
    </Link>
  );
}
