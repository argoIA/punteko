import { BigLink } from "./big-link";
import { BigSubmitButton } from "./big-submit-button";
import type { PassResult } from "./pass-result";
import { SCAN_HREF } from "./scan-href";

type PassResultActionsProps = {
  result: PassResult;
  isPending: boolean;
};

export function PassResultActions({ result, isPending }: PassResultActionsProps) {
  if (result.canRetry || result.offer) {
    return (
      <>
        {result.canRetry && <BigSubmitButton label="Reintentar" isPending={isPending} />}
        {result.offer && <BigLink {...result.offer} variant="primary" />}
        <BigLink href={SCAN_HREF} variant="secondary" label="Escanear siguiente" />
      </>
    );
  }

  return (
    <>
      <BigLink href={SCAN_HREF} variant="primary" label="Escanear siguiente" />
      <BigLink href="/dashboard" variant="secondary" label="Volver al panel" />
    </>
  );
}
