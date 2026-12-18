import { hasFailedCompletely } from "@/domain/delivery";
import type { ComposedNotification } from "@/domain/notification";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendNews } from "@/lib/wallet/send-news";

type SavedNotification = {
  notification_id: string;
  pass_ids: string[];
};

type Business = {
  id: string;
  name: string;
};

export async function deliverNotification(
  business: Business,
  { message, sentOn }: ComposedNotification,
): Promise<{ isDelivered: boolean }> {
  const supabase = createAdminClient();
  const { data: saved } = await supabase
    .rpc("save_notification", {
      notified_business_id: business.id,
      notification_message: message,
      notification_sent_on: sentOn,
    })
    .maybeSingle<SavedNotification>()
    .throwOnError();

  if (!saved) {
    return { isDelivered: true };
  }

  const news = { id: saved.notification_id, businessName: business.name, message };
  const deliveries = await sendNews(news, saved.pass_ids);

  if (hasFailedCompletely(deliveries)) {
    await supabase.from("notification").delete().eq("id", saved.notification_id).throwOnError();
    return { isDelivered: false };
  }

  return { isDelivered: true };
}
