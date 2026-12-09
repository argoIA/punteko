import { ClockTime } from "./clock-time";

type LastEventProps = {
  at: Date | null;
};

export function LastEvent({ at }: LastEventProps) {
  if (!at) {
    return <span>Aún ninguno hoy</span>;
  }

  return (
    <span>
      Último: <ClockTime at={at} />
    </span>
  );
}
