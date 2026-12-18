import { createOwnerClient } from "@/lib/supabase/server";

type NotificationRow = {
  id: string;
  message: string;
  recipient_count: number;
  created_at: string;
};

export type SentNotification = {
  id: string;
  message: string;
  recipientCount: number;
  sentAt: Date;
};

export async function listNotifications(): Promise<SentNotification[]> {
  const supabase = await createOwnerClient();
  const { data } = await supabase
    .from("notification")
    .select("id, message, recipient_count, created_at")
    .order("created_at", { ascending: false })
    .returns<NotificationRow[]>()
    .throwOnError();

  return data.map((row) => ({
    id: row.id,
    message: row.message,
    recipientCount: row.recipient_count,
    sentAt: new Date(row.created_at),
  }));
}
