import { CheckIcon } from "@/components/icons/CheckIcon";
import { ApplePassMock } from "../ApplePassMock";

const CORNER = "absolute size-12 border-primary";

export function ScanScreen() {
  return (
    <div className="flex h-[844px] flex-col items-center gap-10 bg-surface-active pt-[120px]">
      <div className="relative flex h-[430px] w-[330px] items-center justify-center">
        <span className={`${CORNER} top-0 left-0 rounded-tl-2xl border-t-[6px] border-l-[6px]`} />
        <span className={`${CORNER} top-0 right-0 rounded-tr-2xl border-t-[6px] border-r-[6px]`} />
        <span className={`${CORNER} bottom-0 left-0 rounded-bl-2xl border-b-[6px] border-l-[6px]`} />
        <span className={`${CORNER} right-0 bottom-0 rounded-br-2xl border-r-[6px] border-b-[6px]`} />
        <div className="scale-125">
          <ApplePassMock />
        </div>
      </div>
      <p className="flex h-12 items-center gap-2 rounded-full bg-success-bg px-5 text-lg font-semibold text-success-text">
        <CheckIcon className="size-[22px] stroke-[2.5]" />
        Sello añadido
      </p>
    </div>
  );
}
