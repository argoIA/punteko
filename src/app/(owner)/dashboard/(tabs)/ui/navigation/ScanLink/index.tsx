import Link from "next/link";
import { ScanIcon } from "@/components/icons/ScanIcon";

export function ScanLink() {
  return (
    <Link
      href="/dashboard/scan"
      className="flex h-11 items-center gap-2 rounded-control bg-primary px-4 text-sm font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-pressed"
    >
      <ScanIcon className="size-4.5" />
      Escanear
    </Link>
  );
}
