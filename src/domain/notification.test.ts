import { describe, expect, it } from "vitest";
import {
  AlreadySentTodayError,
  InvalidMessageError,
  NoRecipientsError,
  NotificationOutbox,
  cleanMessage,
  messageLength,
  recipientsText,
  wasJustSent,
} from "./notification";

const now = new Date("2026-12-18T10:15:00Z");
const outbox = new NotificationOutbox({ lastSentOn: "2026-12-17", recipientCount: 48 });

describe("cleanMessage", () => {
  it("N1: removes the spaces around the message and replaces line breaks with spaces", () => {
    expect(cleanMessage("  Nuevo tiramisú\n de pistacho \n")).toBe("Nuevo tiramisú de pistacho");
  });
});

describe("messageLength", () => {
  it("N1: counts an emoji as one character", () => {
    expect(messageLength("Hoy 🍰")).toBe(5);
  });
});

describe("NotificationOutbox", () => {
  it("N1: accepts a message of 120 characters", () => {
    expect(outbox.compose("ñ".repeat(120), now).message).toHaveLength(120);
  });

  it("N1: rejects an empty message", () => {
    expect(() => outbox.compose(" \n ", now)).toThrow(InvalidMessageError);
  });

  it("N1: rejects a message of 121 characters", () => {
    expect(() => outbox.compose("a".repeat(121), now)).toThrow(InvalidMessageError);
  });

  it("N2: dates the notification with the day in Madrid", () => {
    const afterMidnightInMadrid = new Date("2026-12-18T23:30:00Z");

    expect(outbox.compose("Hola", afterMidnightInMadrid)).toEqual({ message: "Hola", sentOn: "2026-12-19" });
  });

  it("N2: rejects a second notification on the same day", () => {
    const usedOutbox = new NotificationOutbox({ lastSentOn: "2026-12-18", recipientCount: 48 });

    expect(() => usedOutbox.compose("Hola", now)).toThrow(AlreadySentTodayError);
    expect(usedOutbox.blockedReason(now)).toBe("alreadySentToday");
  });

  it("N2: accepts the next notification from midnight in Madrid", () => {
    const usedOutbox = new NotificationOutbox({ lastSentOn: "2026-12-18", recipientCount: 48 });

    expect(usedOutbox.blockedReason(new Date("2026-12-18T22:59:59Z"))).toBe("alreadySentToday");
    expect(usedOutbox.blockedReason(new Date("2026-12-18T23:00:00Z"))).toBeNull();
  });

  it("N4: rejects a notification without customers who accept promotions", () => {
    const emptyOutbox = new NotificationOutbox({ lastSentOn: null, recipientCount: 0 });

    expect(() => emptyOutbox.compose("Hola", now)).toThrow(NoRecipientsError);
    expect(emptyOutbox.blockedReason(now)).toBe("noRecipients");
  });

  it("is not blocked when nothing has been sent yet", () => {
    expect(new NotificationOutbox({ lastSentOn: null, recipientCount: 1 }).blockedReason(now)).toBeNull();
  });
});

describe("wasJustSent", () => {
  it("is true only during the first minute", () => {
    expect(wasJustSent(now, new Date("2026-12-18T10:15:59Z"))).toBe(true);
    expect(wasJustSent(now, new Date("2026-12-18T10:16:00Z"))).toBe(false);
  });
});

describe("recipientsText", () => {
  it("uses the singular for one customer", () => {
    expect(recipientsText(1)).toBe("1 cliente");
    expect(recipientsText(48)).toBe("48 clientes");
  });
});
