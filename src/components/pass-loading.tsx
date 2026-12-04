import { PendingNotice } from "./pending-notice";

export function PassLoading() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <PendingNotice label="Buscando tarjeta…" />
    </div>
  );
}
