import { NotificationOutbox } from "@/domain/notification";
import { createOwnerClient } from "@/lib/supabase/server";

type BusinessRow = {
  id: string;
  name: string;
  program: [{ logo_url: string }];
  notification: { sent_on: string }[];
};

export type OwnerOutbox = {
  outbox: NotificationOutbox;
  business: { id: string; name: string; logoUrl: string };
};

export async function findNotificationOutbox(): Promise<OwnerOutbox> {
  const supabase = await createOwnerClient();
  const [{ data: business }, { count }] = await Promise.all([
    supabase
      .from("business")
      .select("id, name, program(logo_url), notification(sent_on)")
      .eq("program.is_default", true)
      .order("sent_on", { referencedTable: "notification", ascending: false })
      .limit(1, { referencedTable: "notification" })
      .limit(1)
      .single<BusinessRow>()
      .throwOnError(),
    supabase
      .from("customer")
      .select("id", { count: "exact", head: true })
      .not("marketing_consent_at", "is", null)
      .throwOnError(),
  ]);

  return {
    outbox: new NotificationOutbox({
      lastSentOn: business.notification[0]?.sent_on ?? null,
      recipientCount: count ?? 0,
    }),
    business: { id: business.id, name: business.name, logoUrl: business.program[0].logo_url },
  };
}
