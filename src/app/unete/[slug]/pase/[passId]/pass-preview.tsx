const MAX_STAMPS_PER_SINGLE_ROW = 7;

type PassPreviewProps = {
  color: string;
  reward: string;
  stampsRequired: number;
};

function stampColumns(stampsRequired: number) {
  return stampsRequired <= MAX_STAMPS_PER_SINGLE_ROW ? stampsRequired : Math.ceil(stampsRequired / 2);
}

export function PassPreview({ color, reward, stampsRequired }: PassPreviewProps) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl p-6 text-on-primary" style={{ backgroundColor: color }}>
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-medium tracking-label text-on-primary/80 uppercase">
          Con {stampsRequired} sellos consigues
        </p>
        <p className="font-display text-[28px] leading-8 font-semibold tracking-display text-balance">{reward}</p>
      </div>
      <div
        aria-hidden="true"
        className="grid w-fit gap-2"
        style={{ gridTemplateColumns: `repeat(${stampColumns(stampsRequired)}, 2rem)` }}
      >
        {Array.from({ length: stampsRequired }, (_, index) => (
          <span key={index} className="size-8 rounded-full border-2 border-dashed border-on-primary/45" />
        ))}
      </div>
    </div>
  );
}
