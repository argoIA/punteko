import type { ScanState } from "../../lib/scan-state";

const CORNERS = [
  "top-0 left-0 rounded-tl-2xl border-t-4 border-l-4",
  "top-0 right-0 rounded-tr-2xl border-t-4 border-r-4",
  "bottom-0 left-0 rounded-bl-2xl border-b-4 border-l-4",
  "right-0 bottom-0 rounded-br-2xl border-r-4 border-b-4",
];

const FRAME_STYLES: Record<ScanState["kind"], string> = {
  default: "border-on-primary",
  loading: "border-on-primary [&>div]:motion-safe:animate-scan-pulse",
  valid: "border-success-text",
  invalid: "border-danger motion-safe:animate-scan-shake",
};

type ScanFrameProps = {
  state: ScanState["kind"];
};

export function ScanFrame({ state }: ScanFrameProps) {
  return (
    <div aria-hidden="true" className={`size-60 ${FRAME_STYLES[state]}`}>
      <div className="relative size-full border-inherit">
        {CORNERS.map((corner) => (
          <span key={corner} className={`absolute size-11 border-inherit transition-colors ${corner}`} />
        ))}
      </div>
    </div>
  );
}
