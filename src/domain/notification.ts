import { todayInMadrid } from "./today";

export const MESSAGE_MAX_LENGTH = 120;
const JUST_SENT_MS = 60_000;

export type BlockedReason = "alreadySentToday" | "noRecipients";

export type ComposedNotification = {
  message: string;
  sentOn: string;
};

type NotificationOutboxState = {
  lastSentOn: string | null;
  recipientCount: number;
};

export class InvalidMessageError extends Error {}
export class AlreadySentTodayError extends Error {}
export class NoRecipientsError extends Error {}

export class NotificationOutbox {
  private readonly lastSentOn: string | null;
  readonly recipientCount: number;

  constructor({ lastSentOn, recipientCount }: NotificationOutboxState) {
    this.lastSentOn = lastSentOn;
    this.recipientCount = recipientCount;
  }

  blockedReason(now: Date): BlockedReason | null {
    if (this.lastSentOn === todayInMadrid(now)) {
      return "alreadySentToday";
    }
    return this.recipientCount === 0 ? "noRecipients" : null;
  }

  compose(text: string, now: Date): ComposedNotification {
    const blockedReason = this.blockedReason(now);

    if (blockedReason === "alreadySentToday") {
      throw new AlreadySentTodayError();
    }
    if (blockedReason === "noRecipients") {
      throw new NoRecipientsError();
    }
    if (!isValidMessage(text)) {
      throw new InvalidMessageError();
    }

    return { message: cleanMessage(text), sentOn: todayInMadrid(now) };
  }
}

export function cleanMessage(text: string): string {
  return text.trim().replace(/\s*[\r\n]+\s*/g, " ");
}

export function messageLength(text: string): number {
  return [...cleanMessage(text)].length;
}

export function isValidMessage(text: string): boolean {
  const length = messageLength(text);
  return length > 0 && length <= MESSAGE_MAX_LENGTH;
}

export function wasJustSent(sentAt: Date, now: Date): boolean {
  return now.getTime() - sentAt.getTime() < JUST_SENT_MS;
}

export function recipientsText(count: number): string {
  return count === 1 ? "1 cliente" : `${count} clientes`;
}
