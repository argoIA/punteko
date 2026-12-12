const timeFormat = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});

type ClockTimeProps = {
  at: Date;
};

export function ClockTime({ at }: ClockTimeProps) {
  return (
    <time dateTime={at.toISOString()} className="font-mono">
      {timeFormat.format(at)}
    </time>
  );
}
