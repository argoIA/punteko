import { Button } from "@/components/button";
import { ButtonLink } from "@/components/button-link";
import type { BlockedReason } from "@/domain/notification";
import { findNotificationOutbox } from "@/lib/notifications/find-notification-outbox";

const REASON_ID = "send-blocked-reason";

const REASONS: Record<BlockedReason, string> = {
  alreadySentToday:
    "Ya enviaste la notificación de hoy. Podrás enviar otra mañana.",
  noRecipients: "Aún no tienes clientes que acepten promociones.",
};

export async function SendAction() {
  const { outbox } = await findNotificationOutbox();
  const blockedReason = outbox.blockedReason(new Date());

  if (!blockedReason) {
    return (
      <ButtonLink href="/dashboard/notifications/new">
        Enviar notificación
      </ButtonLink>
    );
  }

  return (
    <>
      <Button type="button" disabled aria-describedby={REASON_ID}>
        Enviar notificación
      </Button>
      <p id={REASON_ID} className="text-sm text-text-muted text-balance">
        {REASONS[blockedReason]}
      </p>
    </>
  );
}
