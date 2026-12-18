"use server";

import { redirect } from "next/navigation";
import {
  AlreadySentTodayError,
  InvalidMessageError,
  NoRecipientsError,
  type ComposedNotification,
  type NotificationOutbox,
} from "@/domain/notification";
import { requireOwnerSession } from "@/lib/auth/require-owner-session";
import { deliverNotification } from "@/lib/notifications/deliver-notification";
import { findNotificationOutbox } from "@/lib/notifications/find-notification-outbox";

const NOTIFICATIONS_HREF = "/dashboard/notifications";

export async function sendNotification(text: string): Promise<{ isDelivered: false }> {
  await requireOwnerSession();
  const { outbox, business } = await findNotificationOutbox();
  const { isDelivered } = await deliverNotification(business, composeOrLeave(outbox, text));

  if (isDelivered) {
    redirect(NOTIFICATIONS_HREF);
  }

  return { isDelivered };
}

function composeOrLeave(outbox: NotificationOutbox, text: string): ComposedNotification {
  try {
    return outbox.compose(text, new Date());
  } catch (error) {
    if (
      error instanceof AlreadySentTodayError ||
      error instanceof NoRecipientsError ||
      error instanceof InvalidMessageError
    ) {
      redirect(NOTIFICATIONS_HREF);
    }
    throw error;
  }
}
