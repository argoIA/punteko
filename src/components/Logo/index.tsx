import { StampRing } from "../stamp/StampRing";

export function Logo() {
  return (
    <p className="flex items-end gap-px font-display text-2xl leading-6 font-semibold tracking-[-0.05em] text-text">
      <span aria-hidden="true">puntek</span>
      <StampRing stamped={6} className="mb-[3px] size-3.5 shrink-0 text-primary" />
      <span className="sr-only">Punteko</span>
    </p>
  );
}
