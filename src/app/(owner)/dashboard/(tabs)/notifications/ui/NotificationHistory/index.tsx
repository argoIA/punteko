import { InlineNotice } from "@/components/InlineNotice";
import { recipientsText, wasJustSent } from "@/domain/notification";
import { listNotifications } from "@/lib/notifications/list-notifications";
import { HistorySection } from "../HistorySection";
import { NotificationRow } from "../NotificationRow";
import { notificationColumns } from "../../lib/notification-columns";

export async function NotificationHistory() {
  const notifications = await listNotifications();
  const [latest] = notifications;

  return (
    <>
      {latest && wasJustSent(latest.sentAt, new Date()) && (
        <InlineNotice
          variant="success"
          title={`Enviada a ${recipientsText(latest.recipientCount)}`}
        />
      )}
      <HistorySection>
        {notifications.length === 0 ? (
          <tr>
            <td
              colSpan={notificationColumns.length}
              className="px-4 py-8 text-center font-medium text-text"
            >
              Aún no has enviado notificaciones
            </td>
          </tr>
        ) : (
          notifications.map((notification) => (
            <NotificationRow
              key={notification.id}
              notification={notification}
            />
          ))
        )}
      </HistorySection>
    </>
  );
}
