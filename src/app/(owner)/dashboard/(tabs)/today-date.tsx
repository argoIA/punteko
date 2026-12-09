import { connection } from "next/server";

const dateFormat = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Europe/Madrid",
});

export async function TodayDate() {
  await connection();
  const now = new Date();

  return (
    <time dateTime={now.toISOString()} className="text-sm text-neutral-500">
      {dateFormat.format(now)}
    </time>
  );
}
