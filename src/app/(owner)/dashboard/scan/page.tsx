import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetOnVisit } from "@/components/reset-on-visit";
import { ActionPicker } from "./action-picker";
import { isScanAction } from "./scan-action";
import { Scanner } from "./scanner";

export const metadata: Metadata = {
  title: "Escanear | Punteko",
};

type ScanPageProps = Pick<PageProps<"/dashboard/scan">, "searchParams">;

export default function ScanPage({ searchParams }: ScanPageProps) {
  return (
    <Suspense>
      <ScanScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function ScanScreen({ searchParams }: ScanPageProps) {
  const { action } = await searchParams;

  if (!isScanAction(action)) {
    return <ActionPicker />;
  }

  return (
    <ResetOnVisit>
      <Scanner action={action} />
    </ResetOnVisit>
  );
}
