import { tableCellClass } from "@/components/Table/table-cell-class";
import type { SentNotification } from "@/lib/notifications/list-notifications";
import { ClockTime } from "../../../ui/activity/ClockTime";

const dayFormat = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "Europe/Madrid" });

type NotificationRowProps = {
  notification: SentNotification;
};

export function NotificationRow({ notification }: NotificationRowProps) {
  return (
    <tr className="align-top">
      <td className={`${tableCellClass} font-medium whitespace-nowrap text-text`}>
        {dayFormat.format(notification.sentAt)}
      </td>
      <td className={`${tableCellClass} text-text-muted`}>
        <ClockTime at={notification.sentAt} />
      </td>
      <td className={`${tableCellClass} wrap-anywhere text-text`}>{notification.message}</td>
      <td className={`${tableCellClass} text-right font-mono font-semibold text-text`}>
        {notification.recipientCount}
      </td>
    </tr>
  );
}
