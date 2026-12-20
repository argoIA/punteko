import type { ReactNode } from "react";

const SCREEN_WIDTH = 390;

const SIZES = {
  large: { frame: "h-[500px] w-[240px] rounded-[44px] p-2", screen: "rounded-[36px]", island: "top-2.5 h-[18px] w-14", width: 224 },
  small: { frame: "h-[266px] w-32 rounded-[26px] p-[5px]", screen: "rounded-[21px]", island: "top-1.5 h-2.5 w-[30px]", width: 118 },
};

type PhoneFrameProps = {
  size: keyof typeof SIZES;
  label: string;
  children: ReactNode;
};

export function PhoneFrame({ size, label, children }: PhoneFrameProps) {
  const { frame, screen, island, width } = SIZES[size];

  return (
    <div role="img" aria-label={label} className={`flex shrink-0 flex-col bg-text ${frame}`}>
      <div className={`relative flex-1 overflow-hidden bg-bg ${screen}`}>
        <div
          aria-hidden="true"
          inert
          className="h-[844px] w-[390px] origin-top-left"
          style={{ transform: `scale(${width / SCREEN_WIDTH})` }}
        >
          {children}
        </div>
        <span className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-text ${island}`} />
      </div>
    </div>
  );
}
