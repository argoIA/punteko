"use client";

import { useRouter } from "next/navigation";
import { Fragment, type ReactNode } from "react";

type ResetOnVisitProps = {
  children: ReactNode;
};

export function ResetOnVisit({ children }: ResetOnVisitProps) {
  const { bfcacheId } = useRouter();

  return <Fragment key={bfcacheId}>{children}</Fragment>;
}
