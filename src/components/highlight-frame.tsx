import type { ReactNode } from "react";

type HighlightFrameProps = {
  color: string;
  children: ReactNode;
};

export function HighlightFrame({ color, children }: HighlightFrameProps) {
  return (
    <div className="rounded-xl p-5 text-white" style={{ backgroundColor: color }}>
      {children}
    </div>
  );
}
