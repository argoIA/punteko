import { AlertIcon } from "@/components/icons/AlertIcon";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { StampLoader } from "@/components/stamp/StampLoader";
import type { ScanState } from "../../lib/scan-state";

const PILL_CLASS = "flex min-h-13 max-w-85 items-center gap-2.5 rounded-3xl py-3.5 text-base font-semibold text-balance";

type ScanMessageProps = {
  state: ScanState;
};

export function ScanMessage({ state }: ScanMessageProps) {
  switch (state.kind) {
    case "default":
      return (
        <p className={`${PILL_CLASS} bg-overlay px-5 font-medium text-on-primary`}>Apunta la cámara al QR de la tarjeta</p>
      );
    case "loading":
      return (
        <p role="status" className={`${PILL_CLASS} bg-overlay pr-5 pl-3.5 text-on-primary`}>
          <StampLoader tone="onPrimary" className="size-7" />
          Buscando cliente…
        </p>
      );
    case "valid":
      return (
        <p role="status" className={`${PILL_CLASS} bg-success-bg pr-5 pl-3.5 text-success-text`}>
          <CheckIcon className="size-6 shrink-0 stroke-[2.5]" />
          {state.customerName}
        </p>
      );
    case "invalid":
      return (
        <p role="alert" className={`${PILL_CLASS} bg-danger-bg pr-5 pl-3.5 text-danger-text`}>
          <AlertIcon className="size-6 shrink-0 stroke-2" />
          {state.message}
        </p>
      );
  }
}
