export const RESEND_WAIT_SECONDS = 60;

export function secondsUntilResend(sentAt: Date, now: Date): number {
  const elapsedSeconds = (now.getTime() - sentAt.getTime()) / 1000;
  return Math.max(0, Math.ceil(RESEND_WAIT_SECONDS - elapsedSeconds));
}
