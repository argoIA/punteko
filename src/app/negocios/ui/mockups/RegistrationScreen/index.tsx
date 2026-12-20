import Image from "next/image";
import { CASA_LISA } from "../../../lib/casa-lisa";

const FIELDS = ["Nombre", "Apellido(s)", "Email"];

export function RegistrationScreen() {
  return (
    <div className="flex h-[844px] flex-col gap-6 px-5 pt-[72px]">
      <Image src={CASA_LISA.logoUrl} alt="" width={120} height={120} className="self-center" />
      <p className="text-center font-display text-[32px] leading-9 font-semibold tracking-display text-text">
        Únete a {CASA_LISA.name}
      </p>
      {FIELDS.map((field) => (
        <div key={field} className="flex flex-col gap-1.5">
          <p className="text-sm font-semibold text-text">{field}</p>
          <div className="h-13 rounded-field border-2 border-border" />
        </div>
      ))}
      <div
        className="flex h-13 items-center justify-center rounded-control text-base font-semibold text-on-primary"
        style={{ backgroundColor: CASA_LISA.color }}
      >
        Obtener mi tarjeta
      </div>
    </div>
  );
}
