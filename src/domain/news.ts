export type News = {
  message: string;
  sentOn: string;
};

const dayFormat = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });

export function datedMessage({ message, sentOn }: News): string {
  return `${message} (${dayFormat.format(new Date(sentOn))})`;
}
