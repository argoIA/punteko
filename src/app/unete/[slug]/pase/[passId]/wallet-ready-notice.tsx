import { CheckIcon } from "@/components/check-icon";

export function WalletReadyNotice() {
  return (
    <div role="status" className="mb-6 flex flex-col items-center text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-green-9 text-white">
        <CheckIcon className="size-7" />
      </div>
      <p className="mt-3 text-lg font-semibold">¡Listo!</p>
      <p className="mt-0.5 text-base text-balance text-white/85">
        Si no la añadiste, vuelve a intentarlo.
      </p>
    </div>
  );
}
