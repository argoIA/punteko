type CountdownSecondsProps = {
  seconds: number;
};

export function CountdownSeconds({ seconds }: CountdownSecondsProps) {
  const tens = Math.floor(seconds / 10);
  const units = seconds % 10;

  return (
    <span className="inline-flex overflow-hidden tabular-nums">
      {tens > 0 && <span>{tens}</span>}
      <span key={seconds} className="motion-safe:animate-digit-drop">
        {units}
      </span>
    </span>
  );
}
