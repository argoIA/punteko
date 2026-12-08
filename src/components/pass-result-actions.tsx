import { BigLink } from "./big-link";
import { BigSubmitButton } from "./big-submit-button";
import type { PassResult } from "./pass-result";

type PassResultActionsProps = {
  result: PassResult;
  scanHref: string;
  isPending: boolean;
};

export function PassResultActions({ result, scanHref, isPending }: PassResultActionsProps) {
  if (result.canRetry || result.offer) {
    return (
      <>
        {result.canRetry && <BigSubmitButton label="Reintentar" isPending={isPending} />}
        {result.offer && <BigLink {...result.offer} variant="primary" />}
        <BigLink href={scanHref} variant="secondary" label="Escanear siguiente" />
      </>
    );
  }

  return (
    <>
      <BigLink href={scanHref} variant="primary" label="Escanear siguiente" />
      <BigLink href="/dashboard" variant="secondary" label="Volver al panel" />
    </>
  );
}
