import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  children?: ReactNode;
};

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 lg:w-[440px] lg:shrink-0">
      <h2 className="font-display text-[32px] leading-9 font-semibold tracking-[-0.03em] text-balance text-text lg:text-5xl lg:leading-[52px] lg:tracking-[-0.04em]">
        {title}
      </h2>
      {children && <p className="text-base text-pretty text-text-muted lg:text-lg lg:leading-7">{children}</p>}
    </div>
  );
}
