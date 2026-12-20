"use client";

import { useActionState, type ReactNode } from "react";
import { Button } from "../../Button";
import { ButtonLink } from "../../ButtonLink";
import type { PassResult } from "../pass-result";
import { PassResultActions } from "../PassResultActions";
import { PassResultMessage } from "../PassResultMessage";
import { SCAN_HREF } from "../scan-href";
import { StampLoader } from "../../stamp/StampLoader";

type PassActionFormProps = {
  action: () => Promise<PassResult>;
  confirmLabel: string;
  pendingLabel: string;
  children: ReactNode;
};

export function PassActionForm({ action, confirmLabel, pendingLabel, children }: PassActionFormProps) {
  const [result, formAction, isPending] = useActionState<PassResult | null>(action, null);

  return (
    <form action={formAction} className="flex flex-1 flex-col justify-between gap-10">
      <div className="flex flex-col gap-8">{result ? <PassResultMessage result={result} /> : children}</div>
      <div className="flex flex-col gap-3">
        {result ? (
          <PassResultActions result={result} isPending={isPending} />
        ) : (
          <>
            <Button
              type="submit"
              isPending={isPending}
              pendingIcon={
                <>
                  <StampLoader tone="onPrimary" className="size-5.5" />
                  {pendingLabel}
                </>
              }
            >
              {confirmLabel}
            </Button>
            {isPending ? (
              <Button type="button" variant="secondary" disabled>
                Cancelar
              </Button>
            ) : (
              <ButtonLink href={SCAN_HREF} variant="secondary">
                Cancelar
              </ButtonLink>
            )}
          </>
        )}
      </div>
    </form>
  );
}
