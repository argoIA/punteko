const STAMP_CENTERS = [
  [21, 6.5],
  [33.56, 13.75],
  [33.56, 28.25],
  [21, 35.5],
  [8.44, 28.25],
  [8.44, 13.75],
];

type StampRingProps = {
  stamped: number;
  firstStamped?: number;
  className?: string;
  emptyClassName?: string;
};

export function StampRing({ stamped, firstStamped = 0, className, emptyClassName = "fill-stamp-empty" }: StampRingProps) {
  return (
    <svg viewBox="0 0 42 42" aria-hidden="true" className={className}>
      {STAMP_CENTERS.map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r="6.5"
          className={index >= firstStamped && index < stamped ? "fill-current" : emptyClassName}
        />
      ))}
    </svg>
  );
}
