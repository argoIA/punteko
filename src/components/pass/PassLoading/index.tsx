import { StampLoader } from "../../stamp/StampLoader";

export function PassLoading() {
  return (
    <p role="status" className="flex flex-1 items-center justify-center gap-3 text-base font-semibold text-text">
      <StampLoader />
      Buscando tarjeta…
    </p>
  );
}
