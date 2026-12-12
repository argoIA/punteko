import type { Metadata } from "next";
import { ResetOnVisit } from "@/components/reset-on-visit";
import { Scanner } from "./scanner";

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
