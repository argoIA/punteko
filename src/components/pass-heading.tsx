type PassHeadingProps = {
  eyebrow: string;
  customerName: string;
};

export function PassHeading({ eyebrow, customerName }: PassHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-label text-text-muted uppercase">{eyebrow}</p>
      <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-balance text-text">
        {customerName}
      </h1>
    </div>
  );
}
