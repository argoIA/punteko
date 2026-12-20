import Image from "next/image";
import { CASA_LISA } from "../../../lib/casa-lisa";
import { CasaLisaStamp } from "../CasaLisaStamp";
import { QrCode } from "../QrCode";

const PASS_TEXT = "font-[system-ui] text-[#1A1A1A]";
const PASS_LABEL = "text-[9px] leading-3 font-semibold tracking-[0.04em]";
const MAX_STAMPS_IN_ONE_ROW = 5;

export function ApplePassMock() {
  const stampsLeft = CASA_LISA.stampsRequired - CASA_LISA.stamped;
  const rows = CASA_LISA.stampsRequired > MAX_STAMPS_IN_ONE_ROW ? 2 : 1;
  const columns = Math.ceil(CASA_LISA.stampsRequired / rows);

  return (
    <div className={`flex w-[230px] flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_0_0/8%),0_8px_24px_rgb(0_0_0/12%)] ${PASS_TEXT}`}>
      <div className="flex h-[58px] items-center justify-between px-3.5">
        <Image src={CASA_LISA.logoUrl} alt="" width={96} height={96} className="size-[34px]" />
        <div className="flex flex-col items-end">
          <p className={PASS_LABEL}>SELLOS</p>
          <p className="text-[17px] leading-5">
            {CASA_LISA.stamped}/{CASA_LISA.stampsRequired}
          </p>
        </div>
      </div>
      <div className="flex h-[88px] items-center justify-center bg-[#F3F6FB]">
        <div className="grid gap-x-6 gap-y-1.5" style={{ gridTemplateColumns: `repeat(${columns}, 38px)` }}>
          {Array.from({ length: CASA_LISA.stampsRequired }, (_, index) => (
            <CasaLisaStamp key={index} stamped={index < CASA_LISA.stamped} className="size-[38px]" />
          ))}
        </div>
      </div>
      <div className="flex flex-col px-3.5 pt-2.5">
        <p className={PASS_LABEL}>TE FALTAN {stampsLeft} PARA</p>
        <p className="text-[15px] leading-5">{CASA_LISA.reward}</p>
      </div>
      <div className="flex justify-center pt-3.5 pb-4">
        <div className="rounded-md border border-surface-active bg-white p-1.5">
          <QrCode value={CASA_LISA.joinUrl} color="#1A1A1A" className="size-[74px]" />
        </div>
      </div>
    </div>
  );
}
