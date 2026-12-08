import Link from "next/link";
import { Header } from "@/components/header";

export function ScanHeader() {
  return (
    <Header>
      <Link href="/dashboard" className="flex h-11 items-center text-sm font-medium underline">
        Volver al panel
      </Link>
    </Header>
  );
}
