const madridClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23",
});

function madridWallClockAsUtc(date: Date): number {
  const parts = madridClock.formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((candidate) => candidate.type === type)?.value);
  return Date.UTC(part("year"), part("month") - 1, part("day"), part("hour"), part("minute"), part("second"));
}

export function todayInMadrid(now: Date): string {
  return new Date(madridWallClockAsUtc(now)).toISOString().slice(0, 10);
}

export function startOfTodayInMadrid(now: Date): Date {
  const madridNow = new Date(madridWallClockAsUtc(now));
  const midnightAsUtc = Date.UTC(
    madridNow.getUTCFullYear(),
    madridNow.getUTCMonth(),
    madridNow.getUTCDate(),
  );
  const madridOffset = madridWallClockAsUtc(new Date(midnightAsUtc)) - midnightAsUtc;
  return new Date(midnightAsUtc - madridOffset);
}
