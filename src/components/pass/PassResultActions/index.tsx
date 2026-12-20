import { Button } from "../../Button";
import { ButtonLink } from "../../ButtonLink";
import type { PassResult } from "../pass-result";
import { SCAN_HREF } from "../scan-href";

type PassResultActionsProps = {
  result: PassResult;
  isPending: boolean;
};

export function PassResultActions({ result, isPending }: PassResultActionsProps) {
  if (result.canRetry || result.offer) {
    return (
      <>
        {result.canRetry && (
          <Button type="submit" isPending={isPending} pendingLabel="Reintentando…">
            Reintentar
          </Button>
        )}
        {result.offer && <ButtonLink href={result.offer.href}>{result.offer.label}</ButtonLink>}
        <ButtonLink href={SCAN_HREF} variant="secondary">
          Escanear siguiente
        </ButtonLink>
      </>
    );
  }

  return (
    <>
      <ButtonLink href={SCAN_HREF}>Escanear siguiente</ButtonLink>
      <ButtonLink href="/dashboard" variant="secondary">
        Volver al panel
      </ButtonLink>
    </>
  );
}
