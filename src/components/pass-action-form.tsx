"use client";

import { useActionState, type ReactNode } from "react";
import { BigLink } from "./big-link";
import { BigSubmitButton } from "./big-submit-button";
import { PendingNotice } from "./pending-notice";
import type { PassResult } from "./pass-result";
import { PassResultActions } from "./pass-result-actions";
import { PassResultMessage } from "./pass-result-message";

type PassActionFormProps = {
  action: () => Promise<PassResult>;
  confirmLabel: string;
  pendingLabel: string;
  cancelLabel: string;
  scanHref: string;
  children: ReactNode;
};

export function PassActionForm({
  action,
  confirmLabel,
  pendingLabel,
  cancelLabel,
  scanHref,
  children,
}: PassActionFormProps) {
  const [result, formAction, isPending] = useActionState<PassResult | null>(action, null);

  return (
    <form action={formAction} className="flex flex-1 flex-col">
      <div className={`rounded-lg bg-green-11 py-4 text-white ${isPending ? "" : "invisible"}`}>
        <PendingNotice label={pendingLabel} />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
        {result ? <PassResultMessage result={result} /> : children}
      </div>
      <div className="flex flex-col gap-3">
        {result ? (
          <PassResultActions result={result} scanHref={scanHref} isPending={isPending} />
        ) : (
          <>
            <BigSubmitButton label={confirmLabel} isPending={isPending} />
            <div className={isPending ? "invisible" : undefined}>
              <BigLink href={scanHref} variant="secondary" label={cancelLabel} />
            </div>
          </>
        )}
      </div>
    </form>
  );
}
