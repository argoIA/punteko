const MAX_SINGLE_ROW = 5;

const SLOT_STYLES = {
  empty: "bg-stamp-empty",
  stamped: "bg-primary",
  next: "border-2 border-dashed border-primary",
  new: "bg-primary ring-6 ring-primary/20 motion-safe:animate-stamp-in",
};

type StampProgressProps = {
  stampCount: number;
  stampsRequired: number;
  highlight: "next" | "new";
};

export function StampProgress({ stampCount, stampsRequired, highlight }: StampProgressProps) {
  const columns = stampsRequired <= MAX_SINGLE_ROW ? stampsRequired : Math.ceil(stampsRequired / 2);
  const label = `${stampCount} de ${stampsRequired} sellos`;

  return (
    <div role="img" aria-label={label} className="flex flex-col gap-4">
      <p aria-hidden="true" className="flex items-baseline gap-1.5">
        <span className="font-display text-[32px] leading-9 font-semibold tracking-display text-text">{stampCount}</span>
        <span className="text-base text-text-muted">de {stampsRequired} sellos</span>
      </p>
      <div className="grid w-fit gap-3" style={{ gridTemplateColumns: `repeat(${columns}, 2.5rem)` }}>
        {Array.from({ length: stampsRequired }, (_, index) => (
          <span key={index} className={`size-10 rounded-full ${SLOT_STYLES[slotOf(index, stampCount, highlight)]}`} />
        ))}
      </div>
    </div>
  );
}

function slotOf(index: number, stampCount: number, highlight: StampProgressProps["highlight"]): keyof typeof SLOT_STYLES {
  if (highlight === "new" && index === stampCount - 1) {
    return "new";
  }
  if (index < stampCount) {
    return "stamped";
  }
  if (highlight === "next" && index === stampCount) {
    return "next";
  }
  return "empty";
}
