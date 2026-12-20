import type { Metadata } from "next";
import { ResetOnVisit } from "@/components/ResetOnVisit";
import { Scanner } from "./ui/Scanner";

export const metadata: Metadata = {
  title: "Escanear | Punteko",
};

export default function ScanPage() {
  return (
    <ResetOnVisit>
      <Scanner />
    </ResetOnVisit>
  );
}
